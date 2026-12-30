import { Resend } from "resend";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "./site-config";
import { formatDisplayDate } from "./availability";
import {
  ADMIN_BOOKING_PATH,
  BALANCE_DUE_DAYS_BEFORE_ARRIVAL,
  CANCELLATION_FULL_REFUND_DAYS,
  formatUsdFromCents,
  getPaymentStageLabel,
  type PaymentStage,
} from "./payment-config";
import {
  createInquiryToken,
  isSigningConfigured,
  type PaymentTokenPayload,
} from "./payment-tokens";
import type { Locale } from "./translations";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function resolveSiteBaseUrl(request?: Request): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.APP_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, "");
  }
  if (request) {
    try {
      return new URL(request.url).origin;
    } catch {
      // fall through
    }
  }
  return SITE_URL;
}

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.BOOKING_RECIPIENT_EMAIL?.trim();
  const fromEmail =
    process.env.BOOKING_FROM_EMAIL?.trim() ||
    `${SITE_NAME} <onboarding@resend.dev>`;
  return { apiKey, recipientEmail, fromEmail };
}

function wrapEmailLayout(params: {
  lang: Locale;
  title: string;
  eyebrow: string;
  heading: string;
  bodyHtml: string;
  footerText: string;
}): string {
  return `<!DOCTYPE html>
<html lang="${params.lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(params.title)}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#F7F6F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141414;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:24px;border:1px solid #E5E3DC;overflow:hidden;">
      <tr>
        <td style="padding:28px 32px 20px;border-bottom:1px solid #EFEEEA;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:#795900;">
            ${escapeHtml(params.eyebrow)}
          </p>
          <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:600;color:#141414;">
            ${escapeHtml(params.heading)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 32px;">
          ${params.bodyHtml}
        </td>
      </tr>
      <tr>
        <td style="padding:16px 32px;background:#F7F6F2;border-top:1px solid #EFEEEA;font-size:12px;color:#555553;text-align:center;">
          ${escapeHtml(params.footerText)}
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendPaymentLinkEmailToGuest(params: {
  payload: PaymentTokenPayload;
  paymentUrl: string;
  validDays: number;
}): Promise<{ ok: true; id?: string } | { ok: false; error: string }> {
  const { apiKey, recipientEmail, fromEmail } = getResendConfig();
  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY is not configured." };
  }

  const { payload, paymentUrl, validDays } = params;
  const isFr = payload.locale === "fr";
  const arrivalFmt = formatDisplayDate(payload.arrival, payload.locale);
  const departureFmt = formatDisplayDate(payload.departure, payload.locale);
  const dueFmt = formatDisplayDate(payload.balanceDueDate, payload.locale);
  const stageLabel = getPaymentStageLabel(payload.stage, payload.locale);
  const amountFmt = formatUsdFromCents(payload.amountCents, payload.locale, {
    includeCode: true,
  });
  const totalFmt = formatUsdFromCents(payload.totalCents, payload.locale, {
    includeCode: true,
  });
  const remainingFmt = formatUsdFromCents(
    payload.remainingCents,
    payload.locale,
    { includeCode: true },
  );

  const subject = isFr
    ? `[Finca Ventanas] Confirmation & règlement · ${stageLabel} (${payload.ref})`
    : `[Finca Ventanas] Stay confirmation & payment · ${stageLabel} (${payload.ref})`;

  const heading = isFr
    ? payload.stage === "balance"
      ? "Règlement du solde de votre séjour"
      : "Vos dates sont confirmées"
    : payload.stage === "balance"
      ? "Final balance for your upcoming stay"
      : "Your dates are confirmed";

  const intro = isFr
    ? payload.stage === "balance"
      ? `Bonjour ${payload.name}, votre séjour à Finca Ventanas approche ! Voici votre lien sécurisé pour régler le solde restant (${amountFmt}).`
      : `Bonjour ${payload.name}, nous avons le plaisir de vous confirmer la disponibilité de Finca Ventanas pour vos dates. Pour bloquer définitivement votre séjour, il vous suffit de régler ${payload.stage === "deposit" ? `l’acompte de 50 % (${amountFmt})` : `le séjour (${amountFmt})`}.`
    : payload.stage === "balance"
      ? `Hello ${payload.name}, your stay at Finca Ventanas is approaching! Here is your secure link to settle the remaining balance (${amountFmt}).`
      : `Hello ${payload.name}, we are delighted to confirm that Finca Ventanas is available for your dates. To finalize your reservation, please settle ${payload.stage === "deposit" ? `the 50% deposit (${amountFmt})` : `your stay (${amountFmt})`}.`;

  const noteBlockHtml = payload.note
    ? `<div style="margin:0 0 20px;padding:14px 16px;background:#F7F6F2;border-radius:12px;border:1px solid #E5E3DC;">
         <p style="margin:0 0 4px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#795900;">
           ${isFr ? "Message de notre conciergerie" : "Note from our concierge"}
         </p>
         <p style="margin:0;font-size:14px;line-height:1.5;color:#141414;">${escapeHtml(payload.note)}</p>
       </div>`
    : "";

  const remainingRowHtml =
    payload.stage === "deposit" && payload.remainingCents > 0
      ? `<tr>
           <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">
             ${isFr ? `Solde restant (avant le ${escapeHtml(dueFmt)})` : `Remaining balance (due by ${escapeHtml(dueFmt)})`}
           </td>
           <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">
             ${escapeHtml(remainingFmt)}
           </td>
         </tr>`
      : "";

  const bodyHtml = `
    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#141414;">
      ${escapeHtml(intro)}
    </p>

    ${noteBlockHtml}

    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:24px;">
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">${isFr ? "Séjour" : "Stay"}</td>
        <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:600;color:#141414;text-align:right;">${escapeHtml(arrivalFmt)} → ${escapeHtml(departureFmt)}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">${isFr ? "Durée & voyageurs" : "Duration & guests"}</td>
        <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">${payload.nights} ${isFr ? (payload.nights > 1 ? "nuits" : "nuit") : payload.nights > 1 ? "nights" : "night"} · ${escapeHtml(payload.guests)} ${isFr ? "voyageurs" : "guests"}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">${isFr ? "Montant total du séjour" : "Total stay amount"}</td>
        <td style="padding:10px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">${escapeHtml(totalFmt)}</td>
      </tr>
      ${remainingRowHtml}
      <tr>
        <td style="padding:12px 0;font-size:14px;font-weight:600;color:#141414;">${escapeHtml(stageLabel)}</td>
        <td style="padding:12px 0;font-size:18px;font-weight:700;color:#141414;text-align:right;">${escapeHtml(amountFmt)}</td>
      </tr>
    </table>

    <div style="text-align:center;margin:24px 0;">
      <a href="${escapeHtml(paymentUrl)}" style="display:inline-block;background:#141414;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:600;padding:14px 28px;border-radius:999px;">
        ${isFr ? "Accéder à la page de paiement sécurisé" : "Open secure payment page"}
      </a>
    </div>

    <div style="padding:14px 16px;background:#F7F6F2;border-radius:14px;font-size:13px;line-height:1.55;color:#555553;">
      <p style="margin:0 0 6px;">
        <strong style="color:#141414;">${isFr ? "Moyens de paiement acceptés :" : "Accepted payment methods:"}</strong>
        ${isFr ? "Stripe (Carte bancaire, Apple Pay, Google Pay, prélèvement US ACH) ou virement bancaire Wise (USD ACH/Wire ou IBAN EUR SEPA)." : "Stripe (Credit/Debit Card, Apple Pay, Google Pay, US ACH) or Wise bank transfer (USD ACH/Wire or EUR SEPA IBAN)."}
      </p>
      <p style="margin:0;">
        <strong style="color:#141414;">${isFr ? "Annulation flexible :" : "Flexible cancellation:"}</strong>
        ${isFr ? `Remboursement intégral jusqu’à ${CANCELLATION_FULL_REFUND_DAYS} jours avant l’arrivée. Ce lien est valable ${validDays} jours.` : `Full refund up to ${CANCELLATION_FULL_REFUND_DAYS} days before check-in. This payment link is valid for ${validDays} days.`}
      </p>
    </div>
  `;

  const textBody = [
    `${SITE_NAME} · ${payload.ref}`,
    heading,
    "",
    intro,
    payload.note ? `\n${payload.note}` : "",
    "",
    `${isFr ? "Séjour" : "Stay"}: ${arrivalFmt} -> ${departureFmt} (${payload.nights} ${isFr ? "nuits" : "nights"})`,
    `${isFr ? "Total séjour" : "Stay total"}: ${totalFmt}`,
    `${stageLabel}: ${amountFmt}`,
    payload.stage === "deposit" && payload.remainingCents > 0
      ? `${isFr ? "Solde restant" : "Remaining balance"}: ${remainingFmt} (${isFr ? `avant le ${dueFmt}` : `due by ${dueFmt}`})`
      : "",
    "",
    `${isFr ? "Lien de paiement sécurisé" : "Secure payment link"}: ${paymentUrl}`,
    "",
    isFr
      ? `Annulation : remboursement intégral jusqu'à ${CANCELLATION_FULL_REFUND_DAYS} jours avant l'arrivée. Lien valable ${validDays} jours.`
      : `Cancellation: full refund up to ${CANCELLATION_FULL_REFUND_DAYS} days before arrival. Link valid for ${validDays} days.`,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlBody = wrapEmailLayout({
    lang: payload.locale,
    title: subject,
    eyebrow: `${SITE_NAME} · ${isFr ? "Référence" : "Reference"} ${payload.ref}`,
    heading,
    bodyHtml,
    footerText: isFr
      ? `Une question ? Répondez directement à cet email ou écrivez à ${CONTACT_EMAIL}.`
      : `Questions? Reply directly to this email or write to ${CONTACT_EMAIL}.`,
  });

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [payload.email],
      replyTo: recipientEmail || CONTACT_EMAIL,
      subject,
      html: htmlBody,
      text: textBody,
    });
    if (error) {
      return { ok: false, error: error.message || "Resend error" };
    }
    return { ok: true, id: data?.id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to send email",
    };
  }
}

export async function sendStripePaymentNotificationEmails(params: {
  status: "paid" | "processing" | "failed";
  bookingRef: string;
  stage: PaymentStage;
  arrival: string;
  departure: string;
  nights: number;
  guests: string;
  guestName: string;
  guestEmail: string;
  locale: Locale;
  totalCents: number;
  amountCents: number;
  remainingCents: number;
  balanceDueDate: string;
  stripeReference: string;
  baseUrl: string;
}): Promise<void> {
  const { apiKey, recipientEmail, fromEmail } = getResendConfig();
  if (!apiKey) {
    console.warn("[payment-emails] RESEND_API_KEY missing; skipping emails.");
    return;
  }

  const resend = new Resend(apiKey);
  const isFr = params.locale === "fr";
  const amountFmtGuest = formatUsdFromCents(params.amountCents, params.locale, {
    includeCode: true,
  });
  const amountFmtFr = formatUsdFromCents(params.amountCents, "fr", {
    includeCode: true,
  });
  const remainingFmtGuest = formatUsdFromCents(
    params.remainingCents,
    params.locale,
    { includeCode: true },
  );
  const remainingFmtFr = formatUsdFromCents(params.remainingCents, "fr", {
    includeCode: true,
  });
  const arrivalGuest = formatDisplayDate(params.arrival, params.locale);
  const departureGuest = formatDisplayDate(params.departure, params.locale);
  const arrivalFr = formatDisplayDate(params.arrival, "fr");
  const departureFr = formatDisplayDate(params.departure, "fr");
  const dueGuest = formatDisplayDate(params.balanceDueDate, params.locale);
  const dueFr = formatDisplayDate(params.balanceDueDate, "fr");
  const stageLabelGuest = getPaymentStageLabel(params.stage, params.locale);
  const stageLabelFr = getPaymentStageLabel(params.stage, "fr");

  // 1) Guest email
  const guestSubject =
    params.status === "paid"
      ? isFr
        ? `[Finca Ventanas] Paiement confirmé · ${params.bookingRef}`
        : `[Finca Ventanas] Payment confirmed · ${params.bookingRef}`
      : params.status === "processing"
        ? isFr
          ? `[Finca Ventanas] Prélèvement bancaire en cours · ${params.bookingRef}`
          : `[Finca Ventanas] Bank payment processing · ${params.bookingRef}`
        : isFr
          ? `[Finca Ventanas] Paiement non abouti · ${params.bookingRef}`
          : `[Finca Ventanas] Payment could not be completed · ${params.bookingRef}`;

  const guestHeading =
    params.status === "paid"
      ? isFr
        ? params.stage === "deposit"
          ? "Votre acompte est bien reçu"
          : "Votre séjour est intégralement réglé"
        : params.stage === "deposit"
          ? "Your deposit has been received"
          : "Your stay is paid in full"
      : params.status === "processing"
        ? isFr
          ? "Prélèvement bancaire en cours de validation"
          : "Bank transfer is processing"
        : isFr
          ? "Votre paiement bancaire n’a pas abouti"
          : "Your bank payment was declined";

  const guestMessage =
    params.status === "paid"
      ? isFr
        ? `Merci ${params.guestName}. Nous confirmons la réception de votre règlement de ${amountFmtGuest} (${stageLabelGuest}) pour votre séjour à Finca Ventanas.`
        : `Thank you ${params.guestName}. We confirm receipt of your ${amountFmtGuest} payment (${stageLabelGuest}) for your stay at Finca Ventanas.`
      : params.status === "processing"
        ? isFr
          ? `Merci ${params.guestName}. Votre paiement par prélèvement bancaire US (ACH) de ${amountFmtGuest} a bien été initié. La confirmation définitive vous sera envoyée automatiquement sous 2 à 4 jours ouvrés dès validation bancaire.`
          : `Thank you ${params.guestName}. Your US bank (ACH) payment of ${amountFmtGuest} has been initiated. Final confirmation will be emailed automatically within 2–4 business days once cleared.`
        : isFr
          ? `Bonjour ${params.guestName}, votre prélèvement bancaire de ${amountFmtGuest} n’a pas pu aboutir. Répondez simplement à cet email afin que nous puissions vous renvoyer un lien de paiement par carte ou virement Wise.`
          : `Hello ${params.guestName}, your bank payment of ${amountFmtGuest} could not be completed. Simply reply to this email and we will gladly send a fresh link for card or Wise transfer.`;

  const guestBalanceNote =
    params.status === "paid" &&
    params.stage === "deposit" &&
    params.remainingCents > 0
      ? `<p style="margin:16px 0 0;padding:12px 16px;background:#F7F6F2;border-radius:12px;font-size:13px;line-height:1.5;color:#141414;">
           ${
             isFr
               ? `<strong>Solde restant :</strong> ${escapeHtml(remainingFmtGuest)}, à régler au plus tard ${BALANCE_DUE_DAYS_BEFORE_ARRIVAL} jours avant votre arrivée (le ${escapeHtml(dueGuest)}). Nous vous enverrons le lien de paiement le moment venu.`
               : `<strong>Remaining balance:</strong> ${escapeHtml(remainingFmtGuest)}, due ${BALANCE_DUE_DAYS_BEFORE_ARRIVAL} days before check-in (by ${escapeHtml(dueGuest)}). We will send you the payment link ahead of time.`
           }
         </p>`
      : "";

  const guestHtml = wrapEmailLayout({
    lang: params.locale,
    title: guestSubject,
    eyebrow: `${SITE_NAME} · ${params.bookingRef}`,
    heading: guestHeading,
    bodyHtml: `
      <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#141414;">${escapeHtml(guestMessage)}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">${isFr ? "Séjour" : "Stay"}</td>
          <td style="padding:9px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:600;color:#141414;text-align:right;">${escapeHtml(arrivalGuest)} → ${escapeHtml(departureGuest)}</td>
        </tr>
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">${isFr ? "Échéance" : "Payment"}</td>
          <td style="padding:9px 0;border-bottom:1px solid #EFEEEA;font-size:14px;color:#141414;text-align:right;">${escapeHtml(stageLabelGuest)}</td>
        </tr>
        <tr>
          <td style="padding:9px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">${isFr ? "Montant" : "Amount"}</td>
          <td style="padding:9px 0;border-bottom:1px solid #EFEEEA;font-size:15px;font-weight:700;color:#141414;text-align:right;">${escapeHtml(amountFmtGuest)}</td>
        </tr>
        <tr>
          <td style="padding:9px 0;font-size:12px;color:#555553;">${isFr ? "Référence Stripe" : "Stripe reference"}</td>
          <td style="padding:9px 0;font-size:12px;color:#555553;text-align:right;font-family:monospace;">${escapeHtml(params.stripeReference)}</td>
        </tr>
      </table>
      ${guestBalanceNote}
    `,
    footerText: isFr
      ? `Conditions : remboursement intégral jusqu’à ${CANCELLATION_FULL_REFUND_DAYS} jours avant l’arrivée. Contact : ${CONTACT_EMAIL}`
      : `Policy: full refund up to ${CANCELLATION_FULL_REFUND_DAYS} days before check-in. Contact: ${CONTACT_EMAIL}`,
  });

  // 2) Owner email (with pre-filled 1-click balance request link when deposit is paid!)
  let balanceAdminUrl: string | null = null;
  if (
    params.status === "paid" &&
    params.stage === "deposit" &&
    params.remainingCents > 0 &&
    isSigningConfigured()
  ) {
    const balanceToken = createInquiryToken(
      {
        ref: params.bookingRef,
        arrival: params.arrival,
        departure: params.departure,
        nights: params.nights,
        guests: params.guests,
        name: params.guestName,
        email: params.guestEmail,
        locale: params.locale,
        totalCents: params.totalCents,
        depositCents: params.amountCents,
        balanceCents: params.remainingCents,
        balanceDueDate: params.balanceDueDate,
        preferredMethod: "stripe",
        options: [],
        notes: "",
      },
      365,
    );
    balanceAdminUrl = `${params.baseUrl}${ADMIN_BOOKING_PATH}?inquiry=${encodeURIComponent(balanceToken)}&stage=balance`;
  }

  const ownerStatusBadge =
    params.status === "paid"
      ? "PAIEMENT REÇU"
      : params.status === "processing"
        ? "ACH EN COURS (2–4 JOURS)"
        : "ÉCHEC PAIEMENT ACH";

  const ownerSubject = `[Finca Ventanas] ${ownerStatusBadge} · ${params.bookingRef} (${amountFmtFr})`;
  const ownerHtml = wrapEmailLayout({
    lang: "fr",
    title: ownerSubject,
    eyebrow: `Stripe · ${params.bookingRef}`,
    heading: `${ownerStatusBadge} — ${amountFmtFr}`,
    bodyHtml: `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;">
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Client</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:600;text-align:right;">${escapeHtml(params.guestName)} (${escapeHtml(params.guestEmail)})</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Séjour</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;text-align:right;">${escapeHtml(arrivalFr)} → ${escapeHtml(departureFr)} (${params.nights} nuits)</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Échéance</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;text-align:right;">${escapeHtml(stageLabelFr)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Montant</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:16px;font-weight:700;text-align:right;">${escapeHtml(amountFmtFr)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:12px;color:#555553;">ID Stripe</td>
          <td style="padding:8px 0;font-size:12px;color:#555553;text-align:right;font-family:monospace;">${escapeHtml(params.stripeReference)}</td>
        </tr>
      </table>
      ${
        balanceAdminUrl
          ? `<div style="padding:16px;background:#F7F6F2;border-radius:16px;border:1px solid #E5E3DC;text-align:center;">
               <p style="margin:0 0 12px;font-size:13px;color:#141414;">
                 <strong>Solde restant : ${escapeHtml(remainingFmtFr)}</strong> (échéance le ${escapeHtml(dueFr)}). Conservez cet email : ce bouton pré-remplit l’envoi du solde en 1 clic.
               </p>
               <a href="${escapeHtml(balanceAdminUrl)}" style="display:inline-block;background:#141414;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;padding:11px 22px;border-radius:999px;">
                 Préparer l’appel du solde (${escapeHtml(remainingFmtFr)})
               </a>
             </div>`
          : ""
      }
    `,
    footerText:
      "Vérifiez que les dates sont bien bloquées sur votre calendrier Airbnb.",
  });

  const sends: Promise<unknown>[] = [
    resend.emails.send({
      from: fromEmail,
      to: [params.guestEmail],
      replyTo: recipientEmail || CONTACT_EMAIL,
      subject: guestSubject,
      html: guestHtml,
      text: `${guestHeading}\n\n${guestMessage}\n${params.bookingRef} · ${amountFmtGuest} · ${params.stripeReference}`,
    }),
  ];

  if (recipientEmail) {
    sends.push(
      resend.emails.send({
        from: fromEmail,
        to: [recipientEmail],
        replyTo: params.guestEmail,
        subject: ownerSubject,
        html: ownerHtml,
        text: `${ownerSubject}\nClient: ${params.guestName} (${params.guestEmail})\nSéjour: ${params.arrival} -> ${params.departure}\nMontant: ${amountFmtFr}\nID Stripe: ${params.stripeReference}${balanceAdminUrl ? `\nLien appel solde: ${balanceAdminUrl}` : ""}`,
      }),
    );
  }

  await Promise.allSettled(sends);
}

export async function sendWiseTransferNoticeEmails(params: {
  payload: PaymentTokenPayload;
  currencyUsed: "USD" | "EUR";
  senderName: string;
  transferNote: string;
  baseUrl: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const { apiKey, recipientEmail, fromEmail } = getResendConfig();
  if (!apiKey || !recipientEmail) {
    return {
      ok: false,
      error: "Email service is not configured.",
    };
  }

  const { payload, currencyUsed, senderName, transferNote, baseUrl } = params;
  const resend = new Resend(apiKey);
  const isFr = payload.locale === "fr";
  const amountFr = formatUsdFromCents(payload.amountCents, "fr", {
    includeCode: true,
  });
  const amountGuest = formatUsdFromCents(payload.amountCents, payload.locale, {
    includeCode: true,
  });
  const stageFr = getPaymentStageLabel(payload.stage, "fr");
  const stageGuest = getPaymentStageLabel(payload.stage, payload.locale);
  const arrivalFr = formatDisplayDate(payload.arrival, "fr");
  const departureFr = formatDisplayDate(payload.departure, "fr");

  let balanceAdminUrl: string | null = null;
  if (
    payload.stage === "deposit" &&
    payload.remainingCents > 0 &&
    isSigningConfigured()
  ) {
    const balanceToken = createInquiryToken(
      {
        ref: payload.ref,
        arrival: payload.arrival,
        departure: payload.departure,
        nights: payload.nights,
        guests: payload.guests,
        name: payload.name,
        email: payload.email,
        locale: payload.locale,
        totalCents: payload.totalCents,
        depositCents: payload.amountCents,
        balanceCents: payload.remainingCents,
        balanceDueDate: payload.balanceDueDate,
        preferredMethod: "wise",
        options: [],
        notes: "",
      },
      365,
    );
    balanceAdminUrl = `${baseUrl}${ADMIN_BOOKING_PATH}?inquiry=${encodeURIComponent(balanceToken)}&stage=balance`;
  }

  const ownerSubject = `[Finca Ventanas] Virement Wise annoncé (${currencyUsed}) · ${payload.ref} (${amountFr})`;
  const ownerHtml = wrapEmailLayout({
    lang: "fr",
    title: ownerSubject,
    eyebrow: `Virement Wise / Bancaire · ${payload.ref}`,
    heading: `${payload.name} annonce un virement`,
    bodyHtml: `
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#141414;">
        Le client a cliqué sur « J’ai effectué le virement » depuis sa page de paiement. Vérifiez la réception sur votre compte <strong>Wise (${escapeHtml(currencyUsed)})</strong> puis confirmez-lui par retour d’email.
      </p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:20px;">
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Référence</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;font-weight:700;text-align:right;">${escapeHtml(payload.ref)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Client</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;text-align:right;">${escapeHtml(payload.name)} (${escapeHtml(payload.email)})</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Séjour</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;text-align:right;">${escapeHtml(arrivalFr)} → ${escapeHtml(departureFr)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Échéance & montant</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:15px;font-weight:700;text-align:right;">${escapeHtml(stageFr)} · ${escapeHtml(amountFr)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Compte visé</td>
          <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;text-align:right;">${currencyUsed === "USD" ? "Wise USD (ACH / Wire)" : "Wise EUR (IBAN SEPA)"}</td>
        </tr>
        ${
          senderName
            ? `<tr>
                 <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:13px;color:#555553;">Titulaire émetteur</td>
                 <td style="padding:8px 0;border-bottom:1px solid #EFEEEA;font-size:14px;text-align:right;">${escapeHtml(senderName)}</td>
               </tr>`
            : ""
        }
        ${
          transferNote
            ? `<tr>
                 <td style="padding:8px 0;font-size:13px;color:#555553;">Note / preuve</td>
                 <td style="padding:8px 0;font-size:14px;text-align:right;">${escapeHtml(transferNote)}</td>
               </tr>`
            : ""
        }
      </table>
      ${
        balanceAdminUrl
          ? `<div style="text-align:center;padding-top:4px;">
               <a href="${escapeHtml(balanceAdminUrl)}" style="display:inline-block;background:#141414;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;padding:11px 22px;border-radius:999px;">
                 Lien prêt pour l’appel du solde (50 %)
               </a>
             </div>`
          : ""
      }
    `,
    footerText: "Répondez directement à cet email pour confirmer la réception au client.",
  });

  const guestSubject = isFr
    ? `[Finca Ventanas] Avis de virement reçu · ${payload.ref}`
    : `[Finca Ventanas] Transfer notice received · ${payload.ref}`;

  const guestHtml = wrapEmailLayout({
    lang: payload.locale,
    title: guestSubject,
    eyebrow: `${SITE_NAME} · ${payload.ref}`,
    heading: isFr ? "Merci, votre avis de virement est noté" : "Thank you, your transfer notice is noted",
    bodyHtml: `
      <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#141414;">
        ${
          isFr
            ? `Bonjour ${escapeHtml(payload.name)}, nous avons bien enregistré l’annonce de votre virement Wise (${escapeHtml(currencyUsed)}) pour ${escapeHtml(stageGuest)} (${escapeHtml(amountGuest)}).`
            : `Hello ${escapeHtml(payload.name)}, we have recorded your Wise (${escapeHtml(currencyUsed)}) bank transfer notice for ${escapeHtml(stageGuest)} (${escapeHtml(amountGuest)}).`
        }
      </p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#555553;">
        ${
          isFr
            ? "Nous vous enverrons votre confirmation définitive par email dès réception des fonds sur notre compte."
            : "We will send your final booking confirmation by email as soon as the funds arrive in our account."
        }
      </p>
    `,
    footerText: isFr
      ? `Contact : ${CONTACT_EMAIL}`
      : `Contact: ${CONTACT_EMAIL}`,
  });

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: payload.email,
      subject: ownerSubject,
      html: ownerHtml,
      text: `${ownerSubject}\nClient: ${payload.name} (${payload.email})\nMontant: ${amountFr}\nÉmetteur: ${senderName || "-"}\nNote: ${transferNote || "-"}`,
    });

    if (error) {
      return { ok: false, error: error.message || "Failed to send notice" };
    }

    // Best-effort guest acknowledgment
    await resend.emails
      .send({
        from: fromEmail,
        to: [payload.email],
        replyTo: recipientEmail,
        subject: guestSubject,
        html: guestHtml,
        text: isFr
          ? `Merci ${payload.name}, votre avis de virement (${amountGuest}) pour la référence ${payload.ref} est bien noté.`
          : `Thank you ${payload.name}, your transfer notice (${amountGuest}) for reference ${payload.ref} has been noted.`,
      })
      .catch(() => null);

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to send notice",
    };
  }
}
