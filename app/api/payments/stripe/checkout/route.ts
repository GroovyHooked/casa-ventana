import { NextResponse } from "next/server";
import { SITE_NAME } from "@/lib/site-config";
import { formatDisplayDate } from "@/lib/availability";
import {
  getPaymentStageLabel,
  isStripeConfigured,
  PAYMENT_PATHS,
} from "@/lib/payment-config";
import { verifyPaymentToken } from "@/lib/payment-tokens";
import { resolveSiteBaseUrl } from "@/lib/payment-emails";
import {
  createStripeCheckoutSession,
  getBookingStageStripeStatus,
  StripeApiError,
} from "@/lib/stripe";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { token?: string };
  try {
    body = (await request.json()) as { token?: string };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request." },
      { status: 400 },
    );
  }

  const token = (body.token ?? "").trim();
  const verified = verifyPaymentToken(token);
  if (!verified.ok) {
    const status = verified.reason === "expired" ? 410 : 400;
    return NextResponse.json(
      {
        error:
          verified.reason === "expired"
            ? "This payment link has expired. Please contact Finca Ventanas for a fresh link."
            : "Invalid payment link.",
        reason: verified.reason,
      },
      { status },
    );
  }

  const { payload } = verified;
  const isFr = payload.locale === "fr";

  if (!isStripeConfigured()) {
    return NextResponse.json(
      {
        error: isFr
          ? "Le paiement Stripe n’est pas encore activé sur le serveur."
          : "Stripe online payment is not configured yet.",
      },
      { status: 503 },
    );
  }

  // Duplicate-payment protection without needing a database
  const existing = await getBookingStageStripeStatus(
    payload.ref,
    payload.stage,
  );
  if (existing.state === "paid") {
    return NextResponse.json(
      {
        error: isFr
          ? "Cette échéance a déjà été réglée. Merci !"
          : "This payment has already been completed. Thank you!",
        alreadyPaid: true,
        paymentState: "paid",
      },
      { status: 409 },
    );
  }

  if (existing.state === "processing") {
    return NextResponse.json(
      {
        error: isFr
          ? "Un prélèvement bancaire (ACH) est déjà en cours de validation pour cette échéance."
          : "A US bank (ACH) payment is already processing for this reservation stage.",
        alreadyPaid: true,
        paymentState: "processing",
      },
      { status: 409 },
    );
  }

  const baseUrl = resolveSiteBaseUrl(request);
  const paymentPath = `${PAYMENT_PATHS[payload.locale]}/${encodeURIComponent(token)}`;
  const stageLabel = getPaymentStageLabel(payload.stage, payload.locale);
  const arrivalFmt = formatDisplayDate(payload.arrival, payload.locale, {
    short: true,
  });
  const departureFmt = formatDisplayDate(payload.departure, payload.locale, {
    short: true,
  });

  const productName = `${SITE_NAME} · ${stageLabel}`;
  const productDescription = isFr
    ? `Réf. ${payload.ref} · ${arrivalFmt} → ${departureFmt} (${payload.nights} ${payload.nights > 1 ? "nuits" : "nuit"}, ${payload.guests} voyageurs)`
    : `Ref. ${payload.ref} · ${arrivalFmt} → ${departureFmt} (${payload.nights} ${payload.nights > 1 ? "nights" : "night"}, ${payload.guests} guests)`;

  try {
    const session = await createStripeCheckoutSession({
      bookingRef: payload.ref,
      stage: payload.stage,
      amountCents: payload.amountCents,
      productName,
      productDescription,
      customerEmail: payload.email,
      locale: payload.locale,
      successUrl: `${baseUrl}${paymentPath}?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}${paymentPath}?status=cancelled`,
      metadata: {
        booking_ref: payload.ref,
        stage: payload.stage,
        arrival: payload.arrival,
        departure: payload.departure,
        nights: String(payload.nights),
        guests: payload.guests,
        guest_name: payload.name,
        guest_email: payload.email,
        locale: payload.locale,
        total_cents: String(payload.totalCents),
        amount_cents: String(payload.amountCents),
        remaining_cents: String(payload.remainingCents),
        balance_due_date: payload.balanceDueDate,
      },
    });

    if (!session.url) {
      return NextResponse.json(
        {
          error: isFr
            ? "Impossible d’ouvrir la session Stripe Checkout."
            : "Unable to create Stripe Checkout URL.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      url: session.url,
      sessionId: session.id,
    });
  } catch (err) {
    console.error("[api/payments/stripe/checkout] Error:", err);
    const message =
      err instanceof StripeApiError
        ? err.message
        : isFr
          ? "Une erreur est survenue lors de la création du paiement Stripe."
          : "An unexpected error occurred while creating the Stripe checkout session.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
