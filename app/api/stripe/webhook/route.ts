import { NextResponse } from "next/server";
import {
  resolveSiteBaseUrl,
  sendStripePaymentNotificationEmails,
} from "@/lib/payment-emails";
import {
  StripeApiError,
  verifyStripeWebhookEvent,
  type StripeCheckoutSession,
} from "@/lib/stripe";
import type { PaymentStage } from "@/lib/payment-config";
import type { Locale } from "@/lib/translations";

export const dynamic = "force-dynamic";

function extractBookingMetadata(session: StripeCheckoutSession) {
  const m = session.metadata ?? {};
  const bookingRef = m.booking_ref || session.client_reference_id?.split(":")[0] || "";
  const stage: PaymentStage =
    m.stage === "balance" || m.stage === "full" ? m.stage : "deposit";
  const locale: Locale = m.locale === "en" ? "en" : "fr";
  const guestEmail = m.guest_email || session.customer_email || "";
  const guestName = m.guest_name || "Guest";
  const arrival = m.arrival || "";
  const departure = m.departure || "";
  const nights = Number(m.nights) || 0;
  const guests = m.guests || "6";
  const totalCents = Number(m.total_cents) || session.amount_total || 0;
  const amountCents = session.amount_total || Number(m.amount_cents) || 0;
  const remainingCents = Number(m.remaining_cents) || 0;
  const balanceDueDate = m.balance_due_date || "";
  const stripeReference =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id || session.id;

  return {
    bookingRef,
    stage,
    locale,
    guestEmail,
    guestName,
    arrival,
    departure,
    nights,
    guests,
    totalCents,
    amountCents,
    remainingCents,
    balanceDueDate,
    stripeReference,
  };
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    console.error("[api/stripe/webhook] STRIPE_WEBHOOK_SECRET is missing.");
    return NextResponse.json(
      { error: "Webhook secret not configured." },
      { status: 500 },
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event;
  try {
    event = verifyStripeWebhookEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message =
      err instanceof StripeApiError ? err.message : "Invalid webhook signature.";
    console.error("[api/stripe/webhook] Signature verification failed:", message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const baseUrl = resolveSiteBaseUrl(request);

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const meta = extractBookingMetadata(session);
      if (meta.bookingRef && meta.guestEmail) {
        const status =
          session.payment_status === "paid" ? "paid" : "processing";
        await sendStripePaymentNotificationEmails({
          ...meta,
          status,
          baseUrl,
        });
      }
    } else if (event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object;
      const meta = extractBookingMetadata(session);
      if (meta.bookingRef && meta.guestEmail) {
        await sendStripePaymentNotificationEmails({
          ...meta,
          status: "paid",
          baseUrl,
        });
      }
    } else if (event.type === "checkout.session.async_payment_failed") {
      const session = event.data.object;
      const meta = extractBookingMetadata(session);
      if (meta.bookingRef && meta.guestEmail) {
        await sendStripePaymentNotificationEmails({
          ...meta,
          status: "failed",
          baseUrl,
        });
      }
    }
  } catch (err) {
    console.error("[api/stripe/webhook] Error processing event:", err);
    return NextResponse.json(
      { error: "Webhook processing error." },
      { status: 500 },
    );
  }

  return NextResponse.json({ received: true });
}
