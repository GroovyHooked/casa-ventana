import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import {
  CONTACT_EMAIL,
  LOCALE_CONFIG,
  LOGO_IMAGE_PATH,
  SITE_NAME,
} from '@/lib/site-config';
import { getWisePublicConfig, isStripeConfigured } from '@/lib/payment-config';
import { verifyPaymentToken } from '@/lib/payment-tokens';
import {
  getBookingStageStripeStatus,
  retrieveStripeCheckoutSession,
} from '@/lib/stripe';
import type { Locale } from '@/lib/translations';
import PaymentCheckoutView, {
  type PaymentPageLiveStatus,
} from './PaymentCheckoutView';

interface PaymentPageServerProps {
  locale: Locale;
  token: string;
  statusParam?: string;
  sessionIdParam?: string;
}

export default async function PaymentPageServer({
  locale,
  token,
  statusParam,
  sessionIdParam,
}: PaymentPageServerProps) {
  const isFr = locale === 'fr';
  const homePath = LOCALE_CONFIG[locale].path;
  const verified = verifyPaymentToken(token);

  if (!verified.ok) {
    const isExpired = verified.reason === 'expired';
    return (
      <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141414]">
        <header className="px-4 sm:px-6 pt-5">
          <nav className="max-w-3xl mx-auto rounded-full bg-white/95 shadow-sm border border-[#D9D7D0]/60 pl-2 pr-4 py-1.5 flex items-center justify-between gap-4">
            <Link
              href={homePath}
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141414]"
            >
              <Image
                src={LOGO_IMAGE_PATH}
                alt=""
                width={40}
                height={40}
                sizes="40px"
                className="w-10 h-10 object-contain"
              />
              <span>{SITE_NAME}</span>
            </Link>
            <Link
              href={homePath}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-white px-4 py-1.5 text-xs font-medium hover:opacity-90"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {isFr ? 'Accueil' : 'Home'}
            </Link>
          </nav>
        </header>

        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-lg rounded-[28px] bg-white border border-[#D9D7D0]/60 shadow-sm p-8 text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#F2F1ED] text-[#795900] flex items-center justify-center">
              <AlertCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-3xl text-[#141414]">
              {isExpired
                ? isFr
                  ? 'Ce lien de paiement a expiré'
                  : 'This payment link has expired'
                : isFr
                  ? 'Lien de paiement invalide'
                  : 'Invalid payment link'}
            </h1>
            <p className="text-sm leading-relaxed text-[#555553]">
              {isExpired
                ? isFr
                  ? 'Pour garantir la disponibilité de la villa, nos liens de règlement ont une durée limitée. Écrivez-nous afin que nous vous envoyions immédiatement un nouveau lien.'
                  : 'To keep villa availability accurate, payment links are valid for a limited time. Write to us and we will gladly send a fresh link right away.'
                : isFr
                  ? 'Ce lien semble incomplet ou expiré. Contactez notre conciergerie pour recevoir un nouveau lien sécurisé.'
                  : 'This link appears incomplete or invalid. Please contact our concierge for a new secure payment link.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  isFr
                    ? 'Finca Ventanas · Nouveau lien de paiement'
                    : 'Finca Ventanas · New payment link'
                )}`}
                className="rounded-full bg-[#141414] text-white px-6 py-2.5 text-sm font-medium hover:opacity-90"
              >
                {CONTACT_EMAIL}
              </a>
              <Link
                href={homePath}
                className="rounded-full border border-[#D9D7D0] text-[#141414] px-6 py-2.5 text-sm font-medium hover:bg-[#F2F1ED]"
              >
                {isFr ? 'Retour à la villa' : 'Back to the villa'}
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const { payload } = verified;
  const stripeEnabled = isStripeConfigured();
  const wiseConfig = getWisePublicConfig();

  let liveStatus: PaymentPageLiveStatus =
    statusParam === 'cancelled' ? 'cancelled' : 'unpaid';
  let stripeReference: string | undefined;

  if (stripeEnabled) {
    // 1) If redirected straight back from Stripe Checkout, inspect the session immediately
    if (statusParam === 'success' && sessionIdParam) {
      try {
        const session = await retrieveStripeCheckoutSession(sessionIdParam);
        const matchesBooking =
          session.metadata?.booking_ref === payload.ref &&
          session.metadata?.stage === payload.stage;
        if (matchesBooking) {
          if (session.payment_status === 'paid') {
            liveStatus = 'paid';
          } else if (session.status === 'complete') {
            liveStatus = 'processing';
          }
          stripeReference =
            typeof session.payment_intent === 'string'
              ? session.payment_intent
              : session.payment_intent?.id || session.id;
        }
      } catch (err) {
        console.error('[PaymentPageServer] Session lookup failed:', err);
      }
    }

    // 2) Also check Stripe PaymentIntents in case the user revisits the link later
    if (liveStatus === 'unpaid' || liveStatus === 'cancelled') {
      const existing = await getBookingStageStripeStatus(
        payload.ref,
        payload.stage
      );
      if (existing.state === 'paid') {
        liveStatus = 'paid';
        stripeReference = existing.paymentIntentId;
      } else if (existing.state === 'processing') {
        liveStatus = 'processing';
        stripeReference = existing.paymentIntentId;
      }
    }
  }

  return (
    <PaymentCheckoutView
      locale={locale}
      token={token}
      payload={payload}
      liveStatus={liveStatus}
      stripeReference={stripeReference}
      stripeEnabled={stripeEnabled}
      wiseConfig={wiseConfig}
    />
  );
}
