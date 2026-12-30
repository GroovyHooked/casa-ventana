import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { BOOKING_REF_PREFIX } from "@/lib/site-config";
import { isValidIsoDate } from "@/lib/availability";
import { addDaysIso, diffDaysIso } from "@/lib/ical";
import {
  BALANCE_DUE_DAYS_BEFORE_ARRIVAL,
  DEFAULT_PAYMENT_LINK_VALIDITY_DAYS,
  PAYMENT_PATHS,
  type PaymentStage,
} from "@/lib/payment-config";
import {
  ADMIN_SESSION_COOKIE_NAME,
  createPaymentToken,
  isSigningConfigured,
  verifyAdminSessionToken,
  verifyPaymentToken,
} from "@/lib/payment-tokens";
import {
  resolveSiteBaseUrl,
  sendPaymentLinkEmailToGuest,
} from "@/lib/payment-emails";
import type { Locale } from "@/lib/translations";

export const dynamic = "force-dynamic";

interface CreatePaymentLinkBody {
  ref?: string;
  arrival?: string;
  departure?: string;
  guests?: string;
  name?: string;
  email?: string;
  locale?: string;
  stage?: string;
  totalUsd?: number;
  amountUsd?: number;
  validDays?: number;
  note?: string;
  sendEmail?: boolean;
}

const VALID_STAGES = new Set<PaymentStage>(["deposit", "balance", "full"]);

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  if (!verifyAdminSessionToken(sessionCookie)) {
    return NextResponse.json(
      { error: "Session expirée ou non autorisée. Veuillez vous reconnecter." },
      { status: 401 },
    );
  }

  if (!isSigningConfigured()) {
    return NextResponse.json(
      { error: "BOOKING_SIGNING_SECRET n’est pas configuré sur le serveur." },
      { status: 500 },
    );
  }

  let body: CreatePaymentLinkBody;
  try {
    body = (await request.json()) as CreatePaymentLinkBody;
  } catch {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  const arrival = (body.arrival ?? "").trim();
  const departure = (body.departure ?? "").trim();
  if (!isValidIsoDate(arrival) || !isValidIsoDate(departure)) {
    return NextResponse.json(
      { error: "Dates d’arrivée et de départ invalides." },
      { status: 400 },
    );
  }

  const nights = diffDaysIso(arrival, departure);
  if (nights <= 0 || nights > 180) {
    return NextResponse.json(
      { error: "La date de départ doit être postérieure à la date d’arrivée." },
      { status: 400 },
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  if (!name || name.length > 200) {
    return NextResponse.json({ error: "Nom du client requis." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Adresse email du client invalide." },
      { status: 400 },
    );
  }

  const locale: Locale = body.locale === "en" ? "en" : "fr";
  const stage: PaymentStage = VALID_STAGES.has(body.stage as PaymentStage)
    ? (body.stage as PaymentStage)
    : "deposit";

  const guestsRaw = String(body.guests ?? "6").trim();
  const guests = /^[1-6]$/.test(guestsRaw) ? guestsRaw : "6";

  const totalUsd = Number(body.totalUsd);
  const amountUsd = Number(body.amountUsd);
  if (!Number.isFinite(totalUsd) || totalUsd <= 0 || totalUsd > 500_000) {
    return NextResponse.json(
      { error: "Montant total du séjour invalide." },
      { status: 400 },
    );
  }
  if (!Number.isFinite(amountUsd) || amountUsd < 1 || amountUsd > 500_000) {
    return NextResponse.json(
      { error: "Montant à encaisser invalide." },
      { status: 400 },
    );
  }

  const totalCents = Math.round(totalUsd * 100);
  const amountCents = Math.round(amountUsd * 100);
  const remainingCents =
    stage === "deposit" ? Math.max(0, totalCents - amountCents) : 0;

  const rawRef = (body.ref ?? "").trim().toUpperCase();
  const ref =
    rawRef && /^[A-Z0-9-]{3,32}$/.test(rawRef)
      ? rawRef
      : `${BOOKING_REF_PREFIX}-${Math.floor(100000 + Math.random() * 900000)}`;

  const validDaysRaw = Number(body.validDays);
  const validDays =
    Number.isFinite(validDaysRaw) && validDaysRaw >= 1 && validDaysRaw <= 90
      ? Math.round(validDaysRaw)
      : DEFAULT_PAYMENT_LINK_VALIDITY_DAYS;

  const note = (body.note ?? "").trim().slice(0, 1000);
  const balanceDueDate = addDaysIso(arrival, -BALANCE_DUE_DAYS_BEFORE_ARRIVAL);

  const token = createPaymentToken(
    {
      ref,
      stage,
      arrival,
      departure,
      nights,
      guests,
      name,
      email,
      locale,
      totalCents,
      amountCents,
      remainingCents,
      balanceDueDate,
      note,
    },
    validDays,
  );

  const verified = verifyPaymentToken(token);
  if (!verified.ok) {
    return NextResponse.json(
      { error: "Impossible de signer le lien de paiement." },
      { status: 500 },
    );
  }

  const baseUrl = resolveSiteBaseUrl(request);
  const paymentUrl = `${baseUrl}${PAYMENT_PATHS[locale]}/${token}`;

  let emailSent = false;
  let emailError: string | undefined;

  if (body.sendEmail !== false) {
    const emailRes = await sendPaymentLinkEmailToGuest({
      payload: verified.payload,
      paymentUrl,
      validDays,
    });
    if (emailRes.ok) {
      emailSent = true;
    } else {
      emailError = emailRes.error;
    }
  }

  return NextResponse.json({
    ok: true,
    ref,
    paymentUrl,
    emailSent,
    emailError,
    expiresAt: new Date(verified.payload.exp * 1000).toISOString(),
  });
}
