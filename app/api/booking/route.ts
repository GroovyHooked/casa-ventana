import { NextResponse } from "next/server";
import { Resend } from "resend";
import { BOOKING_REF_PREFIX } from "@/lib/site-config";
import { calculateStay, isValidIsoDate } from "@/lib/availability";
import {
  ADMIN_BOOKING_PATH,
  computePaymentBreakdown,
  formatUsdFromCents,
  type PreferredPaymentMethod,
} from "@/lib/payment-config";
import {
  createInquiryToken,
  isSigningConfigured,
} from "@/lib/payment-tokens";
import { escapeHtml, resolveSiteBaseUrl } from "@/lib/payment-emails";

type GuestOption = "1" | "2" | "3" | "4" | "5" | "6";
type ConciergeOption = "chef" | "yoga" | "transfer" | "groceries";

interface BookingRequestBody {
  arrival?: string;
  departure?: string;
  guests?: string;
  name?: string;
  email?: string;
  notes?: string;
  options?: string[];
  preferredPaymentMethod?: string;
  locale?: string;
  website?: string; // honeypot
}

const VALID_GUESTS = new Set<GuestOption>(["1", "2", "3", "4", "5", "6"]);
const VALID_OPTIONS = new Set<ConciergeOption>([
  "chef",
  "yoga",
  "transfer",
  "groceries",
]);

const OPTION_LABELS: Record<ConciergeOption, string> = {
  chef: "Chef privé à domicile",
  yoga: "Yoga & soins sur la terrasse",
  transfer: "Taxi depuis l’aérodrome de Puerto Jiménez",
  groceries: "Courses livrées à la villa",
};

const API_ERRORS = {
  fr: {
    invalidJson: "Requête JSON invalide.",
    invalidDates: "Dates d’arrivée et de départ invalides.",
    departureBeforeArrival:
      "La date de départ doit être postérieure à la date d’arrivée.",
    minStayHigh:
      "Le séjour minimum en Haute Saison (décembre à avril) est de 3 nuits.",
    minStayGreen:
      "Le séjour minimum en Saison Verte (mai à novembre) est de 3 nuits.",
    missingName: "Veuillez indiquer votre nom complet.",
    invalidEmail: "Veuillez saisir une adresse email valide.",
    notConfigured: "Le service d’envoi d’email n’est pas encore configuré.",
    sendFailed: "Impossible d’envoyer votre demande pour le moment.",
    unexpected: "Une erreur est survenue lors de l’envoi de votre demande.",
  },
  en: {
    invalidJson: "Invalid JSON request.",
    invalidDates: "Invalid check-in or check-out dates.",
    departureBeforeArrival: "Check-out date must be after check-in date.",
    minStayHigh:
      "The minimum stay during High Season (December to April) is 3 nights.",
    minStayGreen:
      "The minimum stay during Green Season (May to November) is 3 nights.",
    missingName: "Please enter your full name.",
    invalidEmail: "Please enter a valid email address.",
    notConfigured: "The email service is not configured yet.",
    sendFailed: "Unable to send your request right now. Please try again later.",
    unexpected: "An unexpected error occurred while sending your request.",
  },
} as const;

function computeStayDetails(arrival: string, departure: string) {
  const calc = calculateStay(arrival, departure);
  if (!calc) {
    return {
      nights: 0,
      rate: 0,
      total: 0,
      season: "green" as const,
      meetsMinStay: false,
      seasonLabel: "Saison Verte",
    };
  }
  return {
    nights: calc.nights,
    rate: calc.rate,
    total: calc.total,
    season: calc.season,
    meetsMinStay: calc.meetsMinStay,
    seasonLabel: calc.season === "high" ? "Haute Saison" : "Saison Verte",
  };
}

function formatDateFr(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function POST(request: Request) {
  let body: BookingRequestBody;
  try {
    body = (await request.json()) as BookingRequestBody;
  } catch {
    return NextResponse.json(
      { error: API_ERRORS.en.invalidJson },
      { status: 400 },
    );
  }

  const locale = body.locale === "en" ? "en" : "fr";
  const errors = API_ERRORS[locale];

  // Honeypot anti-spam: silently accept if filled by a bot
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      reference: `${BOOKING_REF_PREFIX}-${Math.floor(100000 + Math.random() * 900000)}`,
    });
  }

  const arrival = (body.arrival ?? "").trim();
  const departure = (body.departure ?? "").trim();
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const notes = (body.notes ?? "").trim().slice(0, 2000);
  const guestsRaw = (body.guests ?? "6").trim() as GuestOption;
  const preferredPaymentMethod: PreferredPaymentMethod =
    body.preferredPaymentMethod === "wise" ? "wise" : "stripe";

  if (
    !arrival ||
    !departure ||
    !isValidIsoDate(arrival) ||
    !isValidIsoDate(departure)
  ) {
    return NextResponse.json(
      { error: errors.invalidDates },
      { status: 400 },
    );
  }

  const stay = computeStayDetails(arrival, departure);
  if (stay.nights <= 0) {
    return NextResponse.json(
      { error: errors.departureBeforeArrival },
      { status: 400 },
    );
  }

  if (!stay.meetsMinStay) {
    return NextResponse.json(
      {
        error:
          stay.season === "high" ? errors.minStayHigh : errors.minStayGreen,
      },
      { status: 400 },
    );
  }

  if (!name || name.length > 200) {
    return NextResponse.json(
      { error: errors.missingName },
      { status: 400 },
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: errors.invalidEmail },
      { status: 400 },
    );
  }

  const guests: GuestOption = VALID_GUESTS.has(guestsRaw) ? guestsRaw : "6";
  const options: ConciergeOption[] = Array.isArray(body.options)
    ? body.options.filter((opt): opt is ConciergeOption =>
        VALID_OPTIONS.has(opt as ConciergeOption),
      )
    : [];

  const apiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.BOOKING_RECIPIENT_EMAIL;
  const fromEmail =
    process.env.BOOKING_FROM_EMAIL || "Finca Ventanas <onboarding@resend.dev>";

  if (!apiKey || !recipientEmail) {
    console.error(
      "[api/booking] Configuration manquante : RESEND_API_KEY ou BOOKING_RECIPIENT_EMAIL non défini.",
    );
    return NextResponse.json(
      { error: errors.notConfigured },
      { status: 500 },
    );
  }

  const reference = `${BOOKING_REF_PREFIX}-${Math.floor(100000 + Math.random() * 900000)}`;
  const breakdown = computePaymentBreakdown(stay.total, arrival);
  const arrivalFr = formatDateFr(arrival);
  const departureFr = formatDateFr(departure);
  const balanceDueFr = formatDateFr(breakdown.balanceDueDate);
  const formattedTotal = formatUsdFromCents(breakdown.totalCents, "fr", {
    includeCode: true,
  });
  const formattedDeposit = formatUsdFromCents(breakdown.depositCents, "fr", {
    includeCode: true,
  });
  const formattedBalance = formatUsdFromCents(breakdown.balanceCents, "fr", {
    includeCode: true,
  });
  const formattedRate = `${stay.rate.toLocaleString("fr-FR")} $ / nuit`;
  const optionLabels = options.map((opt) => OPTION_LABELS[opt]);
  const preferredPaymentLabelFr =
    preferredPaymentMethod === "wise"
      ? "Virement Wise (USD / IBAN EUR)"
      : "Stripe (Carte, Apple Pay, ACH)";

  // Generate 1-click owner validation link when BOOKING_SIGNING_SECRET is configured
  const baseUrl = resolveSiteBaseUrl(request);
  let validateUrl: string | null = null;
  if (isSigningConfigured()) {
    const inquiryToken = createInquiryToken({
      ref: reference,
      arrival,
      departure,
      nights: stay.nights,
      guests,
      name,
      email,
      locale,
      totalCents: breakdown.totalCents,
      depositCents: breakdown.depositCents,
      balanceCents: breakdown.balanceCents,
      balanceDueDate: breakdown.balanceDueDate,
      preferredMethod: preferredPaymentMethod,
      options,
      notes,
    });
    const defaultStage = breakdown.isWithinBalanceWindow ? "full" : "deposit";
    validateUrl = `${baseUrl}${ADMIN_BOOKING_PATH}?inquiry=${encodeURIComponent(inquiryToken)}&stage=${defaultStage}`;
  }

  const subject = `[Finca Ventanas] Demande ${reference} · ${name} (${arrival} → ${departure})`;

  const guestLabelFr =
    guests === "1" ? "1 voyageur" : `${guests} voyageurs`;

  const textBody = [
    `Nouvelle demande de disponibilité · Finca Ventanas`,
    `Référence : ${reference}`,
    ``,
    `Client`,
    `------`,
    `Nom : ${name}`,
    `Email : ${email}`,
    `Langue du site : ${locale.toUpperCase()}`,
    `Paiement souhaité : ${preferredPaymentLabelFr}`,
    ``,
    `Séjour souhaité`,
    `---------------`,
    `Arrivée : ${arrivalFr} (${arrival})`,
    `Départ : ${departureFr} (${departure})`,
    `Durée : ${stay.nights} ${stay.nights > 1 ? "nuits" : "nuit"}`,
    `Voyageurs : ${guestLabelFr}`,
    `Saison : ${stay.seasonLabel} (${formattedRate})`,
    `Total locatif : ${formattedTotal}`,
    `Acompte (50 %) : ${formattedDeposit}`,
    `Solde (50 % avant le ${balanceDueFr}) : ${formattedBalance}`,
    ``,
    `Services sur demande : ${
      optionLabels.length > 0 ? optionLabels.join(", ") : "Aucun"
    }`,
    `Précisions / notes : ${notes || "Aucune"}`,
    validateUrl
      ? `\nValider & envoyer le lien de paiement (Stripe / Wise) :\n${validateUrl}`
      : ``,
    ``,
    `Répondez directement à cet email pour contacter ${name} (${email}).`,
  ]
    .filter(Boolean)
    .join("\n");

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeNotes = notes
    ? escapeHtml(notes)
    : "Aucune précision supplémentaire";
  const safeOptionsHtml =
    optionLabels.length > 0
      ? optionLabels
          .map(
            (label) =>
              `<span style="display:inline-block;background:#F2F1ED;border:1px solid #D9D7D0;border-radius:999px;padding:4px 12px;font-size:12px;color:#141414;margin:0 6px 6px 0;">${escapeHtml(label)}</span>`,
          )
          .join("")
      : '<span style="color:#555553;">Aucun service sélectionné</span>';

  const ownerValidationCtaHtml = validateUrl
    ? `<div style="margin-bottom:16px;padding:18px 20px;background:#F7F6F2;border:1px solid #E2B44F;border-radius:16px;text-align:center;">
         <p style="margin:0 0 12px;font-size:13px;line-height:1.5;color:#141414;">
           Une fois les dates vérifiées et bloquées sur Airbnb, envoyez le lien de paiement sécurisé (${breakdown.isWithinBalanceWindow ? "100 % — séjour < 30 j" : `acompte 50 % : ${escapeHtml(formattedDeposit)}`}) en 1 clic :
         </p>
         <a href="${escapeHtml(validateUrl)}" style="display:inline-block;background:#E2B44F;color:#261A00;text-decoration:none;font-size:14px;font-weight:700;padding:12px 24px;border-radius:999px;">
           Valider &amp; envoyer le lien de paiement
         </a>
       </div>`
    : "";

  const htmlBody = `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#F7F6F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141414;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:24px;border:1px solid #E5E3DC;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px 20px;border-bottom:1px solid #EFEEEA;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#795900;">
            Finca Ventanas · Référence ${escapeHtml(reference)}
          </p>
          <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:600;color:#141414;">
            Nouvelle demande de disponibilité
          </h1>
        </td>
      </tr>

      <tr>
        <td style="padding:24px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F7F6F2;border:1px solid #E5E3DC;border-radius:16px;padding:16px 20px;margin-bottom:20px;">
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#555553;width:40%;">Client</td>
              <td style="padding:4px 0;font-size:14px;font-weight:600;color:#141414;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#555553;">Email</td>
              <td style="padding:4px 0;font-size:14px;">
                <a href="mailto:${safeEmail}" style="color:#141414;text-decoration:underline;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#555553;">Langue du visiteur</td>
              <td style="padding:4px 0;font-size:14px;color:#141414;">${locale === "fr" ? "Français" : "English"}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#555553;">Paiement souhaité</td>
              <td style="padding:4px 0;font-size:14px;font-weight:600;color:#141414;">${escapeHtml(preferredPaymentLabelFr)}</td>
            </tr>
          </table>

          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Arrivée</td>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:600;color:#141414;text-align:right;">${escapeHtml(arrivalFr)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Départ</td>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:600;color:#141414;text-align:right;">${escapeHtml(departureFr)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Durée &amp; saison</td>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">${stay.nights} ${stay.nights > 1 ? "nuits" : "nuit"} · ${escapeHtml(stay.seasonLabel)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Voyageurs</td>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">${escapeHtml(guestLabelFr)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Acompte à la confirmation (50 %)</td>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:600;color:#795900;text-align:right;">${escapeHtml(formattedDeposit)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Solde (50 % avant le ${escapeHtml(balanceDueFr)})</td>
              <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">${escapeHtml(formattedBalance)}</td>
            </tr>
            <tr>
              <td style="padding:12px 0;font-size:14px;font-weight:600;color:#141414;">Total locatif estimé</td>
              <td style="padding:12px 0;font-size:16px;font-weight:700;color:#141414;text-align:right;">${escapeHtml(formattedTotal)}</td>
            </tr>
          </table>

          <div style="margin-bottom:18px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#555553;">
              Services sur demande
            </p>
            <div>${safeOptionsHtml}</div>
          </div>

          <div style="margin-bottom:22px;">
            <p style="margin:0 0 6px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#555553;">
              Précisions / notes
            </p>
            <p style="margin:0;padding:12px 16px;background:#F7F6F2;border-radius:12px;font-size:14px;line-height:1.5;color:#141414;">
              ${safeNotes}
            </p>
          </div>

          ${ownerValidationCtaHtml}

          <div style="text-align:center;padding-top:4px;">
            <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Finca Ventanas · Disponibilité (${reference})`)}" style="display:inline-block;background:#141414;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:500;padding:12px 24px;border-radius:999px;">
              Répondre à ${safeName}
            </a>
          </div>
        </td>
      </tr>

      <tr>
        <td style="padding:16px 32px;background:#F7F6F2;border-top:1px solid #EFEEEA;font-size:12px;color:#555553;text-align:center;">
          Vous pouvez aussi cliquer directement sur « Répondre » dans votre boîte mail.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: email,
      subject,
      html: htmlBody,
      text: textBody,
    });

    if (error) {
      console.error("[api/booking] Erreur Resend:", error);
      return NextResponse.json(
        { error: errors.sendFailed },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      id: data?.id,
      reference,
      nights: stay.nights,
      estimatedTotal: stay.total,
      depositAmount: breakdown.depositCents / 100,
      balanceAmount: breakdown.balanceCents / 100,
      balanceDueDate: breakdown.balanceDueDate,
      preferredPaymentMethod,
    });
  } catch (err) {
    console.error("[api/booking] Erreur inattendue:", err);
    return NextResponse.json(
      { error: errors.unexpected },
      { status: 500 },
    );
  }
}
