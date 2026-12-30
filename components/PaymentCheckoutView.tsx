'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Landmark,
  Loader2,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  LEGAL_PATHS,
  LOCALE_CONFIG,
  LOGO_IMAGE_PATH,
  SITE_NAME,
} from '@/lib/site-config';
import { formatDisplayDate } from '@/lib/availability';
import {
  BALANCE_DUE_DAYS_BEFORE_ARRIVAL,
  CANCELLATION_FULL_REFUND_DAYS,
  formatUsdFromCents,
  getPaymentStageLabel,
  type WisePublicConfig,
} from '@/lib/payment-config';
import type { PaymentTokenPayload } from '@/lib/payment-tokens';
import type { Locale } from '@/lib/translations';

export type PaymentPageLiveStatus =
  | 'unpaid'
  | 'paid'
  | 'processing'
  | 'cancelled';

interface PaymentCheckoutViewProps {
  locale: Locale;
  token: string;
  payload: PaymentTokenPayload;
  liveStatus: PaymentPageLiveStatus;
  stripeReference?: string;
  stripeEnabled: boolean;
  wiseConfig: WisePublicConfig;
}

type PaymentTab = 'stripe' | 'wise';
type WiseCurrencyTab = 'USD' | 'EUR';

export default function PaymentCheckoutView({
  locale,
  token,
  payload,
  liveStatus,
  stripeReference,
  stripeEnabled,
  wiseConfig,
}: PaymentCheckoutViewProps) {
  const isFr = locale === 'fr';
  const homePath = LOCALE_CONFIG[locale].path;
  const termsPath = LEGAL_PATHS[locale].terms;

  const defaultTab: PaymentTab = stripeEnabled ? 'stripe' : 'wise';
  const [activeTab, setActiveTab] = useState<PaymentTab>(defaultTab);
  const [wiseCurrency, setWiseCurrency] = useState<WiseCurrencyTab>(
    wiseConfig.usd ? 'USD' : wiseConfig.eur ? 'EUR' : 'USD'
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [isLaunchingStripe, setIsLaunchingStripe] = useState(false);
  const [stripeError, setStripeError] = useState('');

  const [senderName, setSenderName] = useState(payload.name);
  const [transferNote, setTransferNote] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isNotifyingWise, setIsNotifyingWise] = useState(false);
  const [wiseError, setWiseError] = useState('');
  const [wiseDeclared, setWiseDeclared] = useState(false);

  const amountFormatted = formatUsdFromCents(payload.amountCents, locale, {
    includeCode: true,
  });
  const totalFormatted = formatUsdFromCents(payload.totalCents, locale, {
    includeCode: true,
  });
  const remainingFormatted = formatUsdFromCents(
    payload.remainingCents,
    locale,
    { includeCode: true }
  );
  const stageLabel = getPaymentStageLabel(payload.stage, locale);
  const arrivalFmt = formatDisplayDate(payload.arrival, locale);
  const departureFmt = formatDisplayDate(payload.departure, locale);
  const dueFmt = formatDisplayDate(payload.balanceDueDate, locale);
  const expiresFmt = new Intl.DateTimeFormat(isFr ? 'fr-FR' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(payload.exp * 1000));

  const copyValue = async (key: string, value: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const el = document.createElement('textarea');
        el.value = value;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleStripeCheckout = async () => {
    if (isLaunchingStripe) return;
    setStripeError('');
    setIsLaunchingStripe(true);

    try {
      const response = await fetch('/api/payments/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        url?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.url) {
        setStripeError(
          data?.error ||
            (isFr
              ? 'Impossible de démarrer le paiement Stripe pour le moment.'
              : 'Unable to start Stripe checkout right now.')
        );
        setIsLaunchingStripe(false);
        return;
      }

      window.location.assign(data.url);
    } catch {
      setStripeError(
        isFr
          ? 'Erreur réseau lors de la connexion à Stripe. Veuillez réessayer.'
          : 'Network error while connecting to Stripe. Please try again.'
      );
      setIsLaunchingStripe(false);
    }
  };

  const handleWiseNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isNotifyingWise || wiseDeclared) return;
    setWiseError('');
    setIsNotifyingWise(true);

    try {
      const response = await fetch('/api/payments/wise-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          currencyUsed: wiseCurrency,
          senderName: senderName.trim(),
          transferNote: transferNote.trim(),
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setWiseError(
          data?.error ||
            (isFr
              ? 'Impossible d’envoyer l’avis de virement pour le moment.'
              : 'Unable to send your transfer notice right now.')
        );
        return;
      }

      setWiseDeclared(true);
    } catch {
      setWiseError(
        isFr
          ? 'Erreur réseau. Vous pouvez aussi nous confirmer votre virement par email.'
          : 'Network error. You may also confirm your transfer by email.'
      );
    } finally {
      setIsNotifyingWise(false);
    }
  };

  const isCompletedOrProcessing =
    liveStatus === 'paid' || liveStatus === 'processing';

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#141414]">
      <header className="px-4 sm:px-6 pt-5">
        <nav
          aria-label={isFr ? 'Navigation' : 'Navigation'}
          className="max-w-5xl mx-auto rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-[#D9D7D0]/60 pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 flex items-center justify-between gap-4"
        >
          <Link
            href={homePath}
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141414] whitespace-nowrap rounded-full pr-1"
          >
            <Image
              src={LOGO_IMAGE_PATH}
              alt=""
              width={40}
              height={40}
              priority
              sizes="40px"
              className="w-10 h-10 object-contain shrink-0"
            />
            <span>{SITE_NAME}</span>
          </Link>

          <Link
            href={homePath}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-white px-4 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {isFr ? 'Retour à la villa' : 'Back to the villa'}
          </Link>
        </nav>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          {/* Page Header */}
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900] tabular-nums">
              {isFr ? 'Règlement sécurisé · Réf.' : 'Secure Payment · Ref.'}{' '}
              {payload.ref}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-[#141414]">
              {liveStatus === 'paid'
                ? isFr
                  ? 'Votre paiement est confirmé'
                  : 'Your payment is confirmed'
                : liveStatus === 'processing'
                  ? isFr
                    ? 'Prélèvement bancaire en cours'
                    : 'Bank transfer is processing'
                  : isFr
                    ? `Régler votre séjour · ${stageLabel}`
                    : `Complete your stay payment · ${stageLabel}`}
            </h1>
          </div>

          {/* Status Banners */}
          {liveStatus === 'paid' && (
            <div className="rounded-[24px] bg-white border border-[#E2B44F] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center shrink-0">
                <Check className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-2xl sm:text-3xl text-[#141414]">
                  {isFr
                    ? `Merci ${payload.name}, votre règlement de ${amountFormatted} est bien reçu.`
                    : `Thank you ${payload.name}, your ${amountFormatted} payment has been received.`}
                </h2>
                <p className="text-sm leading-relaxed text-[#555553]">
                  {payload.stage === 'deposit' && payload.remainingCents > 0
                    ? isFr
                      ? `Votre séjour est officiellement bloqué. Un reçu a été envoyé à ${payload.email}. Le solde restant (${remainingFormatted}) sera exigible ${BALANCE_DUE_DAYS_BEFORE_ARRIVAL} jours avant l’arrivée (le ${dueFmt}) — nous vous enverrons le lien le moment venu.`
                      : `Your dates are officially secured. A confirmation email has been sent to ${payload.email}. The remaining balance (${remainingFormatted}) is due ${BALANCE_DUE_DAYS_BEFORE_ARRIVAL} days before check-in (by ${dueFmt}) — we will email your link ahead of time.`
                    : isFr
                      ? `Votre séjour à Finca Ventanas est intégralement réglé. Un reçu a été envoyé à ${payload.email}. Nous avons hâte de vous accueillir à Cabo Matapalo !`
                      : `Your stay at Finca Ventanas is paid in full. A receipt has been sent to ${payload.email}. We look forward to welcoming you to Cabo Matapalo!`}
                </p>
                {stripeReference && (
                  <p className="text-xs text-[#555553] font-mono">
                    {isFr ? 'Référence Stripe :' : 'Stripe reference:'}{' '}
                    {stripeReference}
                  </p>
                )}
              </div>
            </div>
          )}

          {liveStatus === 'processing' && (
            <div className="rounded-[24px] bg-white border border-[#E2B44F] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F2F1ED] text-[#795900] flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="font-display text-2xl text-[#141414]">
                  {isFr
                    ? 'Prélèvement bancaire américain (ACH) initié'
                    : 'US bank transfer (ACH) initiated'}
                </h2>
                <p className="text-sm leading-relaxed text-[#555553]">
                  {isFr
                    ? `Votre demande de prélèvement ACH de ${amountFormatted} est enregistrée. La validation bancaire prend habituellement 2 à 4 jours ouvrés ; votre reçu définitif sera envoyé automatiquement à ${payload.email}.`
                    : `Your ${amountFormatted} US ACH bank debit has been submitted. Bank settlement typically takes 2–4 business days; your final confirmation will be emailed automatically to ${payload.email}.`}
                </p>
              </div>
            </div>
          )}

          {liveStatus === 'cancelled' && (
            <div
              role="status"
              className="rounded-[20px] bg-white border border-[#D9D7D0] px-5 py-4 text-sm text-[#555553]"
            >
              {isFr
                ? 'Le paiement Stripe a été annulé — aucun montant n’a été débité. Vous pouvez réessayer ci-dessous ou opter pour un virement Wise.'
                : 'Stripe checkout was cancelled — no amount has been charged. You can try again below or switch to a Wise bank transfer.'}
            </div>
          )}

          {/* Main 2-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Stay & Payment Summary */}
            <aside className="lg:col-span-5 rounded-[28px] bg-white border border-[#D9D7D0]/60 shadow-sm p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 border-b border-[#EFEEEA] pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
                    {stageLabel}
                  </p>
                  <p className="font-display text-3xl text-[#141414] tabular-nums mt-0.5">
                    {amountFormatted}
                  </p>
                </div>
                <span className="rounded-full bg-[#F2F1ED] border border-[#D9D7D0] px-3 py-1 text-xs font-semibold text-[#141414] tabular-nums">
                  {payload.ref}
                </span>
              </div>

              <dl className="flex flex-col gap-3 text-sm tabular-nums">
                <div className="flex items-start justify-between gap-3">
                  <dt className="inline-flex items-center gap-2 text-[#555553]">
                    <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {isFr ? 'Séjour' : 'Stay'}
                  </dt>
                  <dd className="text-right font-medium text-[#141414]">
                    {arrivalFmt} → {departureFmt}
                    <span className="block text-xs font-normal text-[#555553]">
                      {payload.nights}{' '}
                      {isFr
                        ? payload.nights > 1
                          ? 'nuits'
                          : 'nuit'
                        : payload.nights > 1
                          ? 'nights'
                          : 'night'}
                    </span>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <dt className="inline-flex items-center gap-2 text-[#555553]">
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {isFr ? 'Voyageurs' : 'Guests'}
                  </dt>
                  <dd className="font-medium text-[#141414]">
                    {payload.guests}{' '}
                    {isFr
                      ? Number(payload.guests) > 1
                        ? 'voyageurs'
                        : 'voyageur'
                      : Number(payload.guests) > 1
                        ? 'guests'
                        : 'guest'}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#555553]">{isFr ? 'Client' : 'Guest'}</dt>
                  <dd className="text-right font-medium text-[#141414]">
                    {payload.name}
                    <span className="block text-xs font-normal text-[#555553]">
                      {payload.email}
                    </span>
                  </dd>
                </div>

                <div className="border-t border-[#EFEEEA] pt-3 flex items-center justify-between gap-3">
                  <dt className="text-[#555553]">
                    {isFr ? 'Montant total du séjour' : 'Total stay amount'}
                  </dt>
                  <dd className="font-medium text-[#141414]">{totalFormatted}</dd>
                </div>

                {payload.stage === 'deposit' && payload.remainingCents > 0 && (
                  <div className="flex items-start justify-between gap-3 text-xs">
                    <dt className="text-[#555553]">
                      {isFr
                        ? `Solde restant (avant le ${dueFmt})`
                        : `Remaining balance (due ${dueFmt})`}
                    </dt>
                    <dd className="font-medium text-[#141414]">
                      {remainingFormatted}
                    </dd>
                  </div>
                )}
              </dl>

              {payload.note && (
                <div className="rounded-[16px] bg-[#F7F6F2] border border-[#E5E3DC] p-3.5 text-xs leading-relaxed text-[#141414]">
                  <p className="font-semibold text-[#795900] uppercase tracking-[1px] text-[10px] mb-1">
                    {isFr ? 'Note de notre conciergerie' : 'Concierge note'}
                  </p>
                  <p>{payload.note}</p>
                </div>
              )}

              <div className="rounded-[16px] bg-[#F7F6F2] p-3.5 text-xs leading-relaxed text-[#555553] flex flex-col gap-2">
                <div className="flex items-start gap-2">
                  <ShieldCheck
                    className="w-4 h-4 text-[#795900] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {isFr
                      ? `Remboursement intégral jusqu’à ${CANCELLATION_FULL_REFUND_DAYS} jours avant l’arrivée. `
                      : `Full refund up to ${CANCELLATION_FULL_REFUND_DAYS} days before check-in. `}
                    <Link
                      href={termsPath}
                      className="text-[#141414] font-medium underline underline-offset-2"
                    >
                      {isFr ? 'Conditions générales' : 'Terms & Conditions'}
                    </Link>
                  </span>
                </div>
                {!isCompletedOrProcessing && (
                  <p className="text-[11px] text-[#555553]">
                    {isFr
                      ? `Lien sécurisé valable jusqu’au ${expiresFmt}.`
                      : `Secure link valid until ${expiresFmt}.`}
                  </p>
                )}
              </div>
            </aside>

            {/* Payment Methods Column */}
            <section className="lg:col-span-7 rounded-[28px] bg-white border border-[#D9D7D0]/60 shadow-sm p-6 sm:p-8 flex flex-col gap-6">
              {isCompletedOrProcessing ? (
                <div className="flex flex-col gap-4 py-2">
                  <h2 className="font-display text-2xl text-[#141414]">
                    {isFr ? 'Besoin d’organiser votre arrivée ?' : 'Planning your arrival?'}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#555553]">
                    {isFr
                      ? 'Vol intérieur San José → Puerto Jiménez, location de 4x4, chef privé ou livraison de courses : répondez simplement à votre email de confirmation ou écrivez-nous.'
                      : 'Domestic flight San José → Puerto Jiménez, 4x4 rental, private chef, or grocery delivery: simply reply to your confirmation email or reach out anytime.'}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href={homePath}
                      className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      {isFr ? 'Retourner sur Finca Ventanas' : 'Return to Finca Ventanas'}
                    </Link>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Finca Ventanas · ${payload.ref}`)}`}
                      className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] text-[#141414] px-6 py-2.5 text-sm font-medium hover:bg-[#F2F1ED] transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-2">
                    <h2 className="font-display text-3xl text-[#141414]">
                      {isFr
                        ? 'Choisissez votre mode de règlement'
                        : 'Choose your payment method'}
                    </h2>
                    <p className="text-sm text-[#555553]">
                      {isFr
                        ? 'Réglez immédiatement en ligne via Stripe ou par virement bancaire Wise (USD ou IBAN EUR).'
                        : 'Pay online securely via Stripe or via Wise bank transfer (US USD account or European EUR IBAN).'}
                    </p>
                  </div>

                  {/* Method Tabs */}
                  <div
                    role="tablist"
                    aria-label={isFr ? 'Modes de paiement' : 'Payment methods'}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <button
                      type="button"
                      role="tab"
                      id="tab-stripe"
                      aria-selected={activeTab === 'stripe'}
                      aria-controls="panel-stripe"
                      onClick={() => setActiveTab('stripe')}
                      className={`rounded-[20px] border p-4 text-left transition-colors flex items-start gap-3 ${
                        activeTab === 'stripe'
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'bg-[#F7F6F2] text-[#141414] border-[#D9D7D0] hover:border-[#141414]/50'
                      }`}
                    >
                      <CreditCard
                        className={`w-5 h-5 mt-0.5 shrink-0 ${
                          activeTab === 'stripe' ? 'text-[#E2B44F]' : 'text-[#555553]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold">
                          {isFr ? 'Paiement en ligne Stripe' : 'Stripe Online Payment'}
                        </span>
                        <span
                          className={`text-xs ${
                            activeTab === 'stripe' ? 'text-white/75' : 'text-[#555553]'
                          }`}
                        >
                          {isFr
                            ? 'Carte, Apple Pay, Google Pay, US ACH'
                            : 'Card, Apple Pay, Google Pay, US ACH'}
                        </span>
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      id="tab-wise"
                      aria-selected={activeTab === 'wise'}
                      aria-controls="panel-wise"
                      onClick={() => setActiveTab('wise')}
                      className={`rounded-[20px] border p-4 text-left transition-colors flex items-start gap-3 ${
                        activeTab === 'wise'
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'bg-[#F7F6F2] text-[#141414] border-[#D9D7D0] hover:border-[#141414]/50'
                      }`}
                    >
                      <Landmark
                        className={`w-5 h-5 mt-0.5 shrink-0 ${
                          activeTab === 'wise' ? 'text-[#E2B44F]' : 'text-[#555553]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold">
                          {isFr ? 'Virement Wise (USD / EUR)' : 'Wise Transfer (USD / EUR)'}
                        </span>
                        <span
                          className={`text-xs ${
                            activeTab === 'wise' ? 'text-white/75' : 'text-[#555553]'
                          }`}
                        >
                          {isFr
                            ? 'ACH USD gratuit · IBAN SEPA EUR'
                            : 'Zero card fees · USD ACH & EUR IBAN'}
                        </span>
                      </span>
                    </button>
                  </div>

                  {/* Panel 1: Stripe */}
                  {activeTab === 'stripe' && (
                    <div
                      role="tabpanel"
                      id="panel-stripe"
                      aria-labelledby="tab-stripe"
                      className="flex flex-col gap-5 pt-1"
                    >
                      <div className="rounded-[20px] bg-[#F7F6F2] border border-[#E5E3DC] p-5 flex flex-col gap-3">
                        <div className="flex flex-wrap gap-2 text-xs font-medium text-[#141414]">
                          <span className="rounded-full bg-white border border-[#D9D7D0] px-3 py-1">
                            Visa / Mastercard / Amex
                          </span>
                          <span className="rounded-full bg-white border border-[#D9D7D0] px-3 py-1">
                            Apple Pay &amp; Google Pay
                          </span>
                          <span className="rounded-full bg-white border border-[#D9D7D0] px-3 py-1">
                            US Bank Account (ACH)
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#555553]">
                          {isFr
                            ? 'Vous allez être redirigé vers la page de règlement chiffrée Stripe Checkout en USD. Aucune donnée bancaire ne transite par Finca Ventanas.'
                            : 'You will be redirected to Stripe’s encrypted checkout page in USD. No card or banking details are ever stored on Finca Ventanas.'}
                        </p>
                      </div>

                      {stripeError && (
                        <p
                          role="alert"
                          className="text-sm text-[#BA1A1A] bg-[#BA1A1A]/10 rounded-[14px] px-4 py-3"
                        >
                          {stripeError}
                        </p>
                      )}

                      {stripeEnabled ? (
                        <button
                          type="button"
                          onClick={handleStripeCheckout}
                          disabled={isLaunchingStripe}
                          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#141414] text-white px-7 py-4 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed tabular-nums"
                        >
                          {isLaunchingStripe ? (
                            <Loader2
                              className="w-4 h-4 animate-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Lock className="w-4 h-4 text-[#E2B44F]" aria-hidden="true" />
                          )}
                          {isLaunchingStripe
                            ? isFr
                              ? 'Redirection sécurisée vers Stripe…'
                              : 'Redirecting securely to Stripe…'
                            : isFr
                              ? `Payer ${amountFormatted} avec Stripe`
                              : `Pay ${amountFormatted} with Stripe`}
                        </button>
                      ) : (
                        <div className="rounded-[16px] bg-[#F2F1ED] border border-[#D9D7D0] p-4 text-sm text-[#555553]">
                          {isFr
                            ? 'Le paiement par carte Stripe est en cours d’activation. Merci d’utiliser l’onglet « Virement Wise » ci-dessus ou de nous contacter.'
                            : 'Stripe online checkout is being activated. Please use the Wise Bank Transfer tab above or contact us.'}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Panel 2: Wise Bank Transfer (USD + EUR IBAN) */}
                  {activeTab === 'wise' && (
                    <div
                      role="tabpanel"
                      id="panel-wise"
                      aria-labelledby="tab-wise"
                      className="flex flex-col gap-5 pt-1"
                    >
                      {wiseConfig.paymentLinkUrl && (
                        <div className="rounded-[20px] bg-[#F7F6F2] border border-[#E2B44F]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="text-sm">
                            <p className="font-semibold text-[#141414]">
                              {isFr ? 'Payer directement via Wise' : 'Pay directly via Wise'}
                            </p>
                            <p className="text-xs text-[#555553]">
                              {isFr
                                ? `Indiquez le montant ${amountFormatted} et la référence ${payload.ref}.`
                                : `Enter ${amountFormatted} and include reference ${payload.ref}.`}
                            </p>
                          </div>
                          <a
                            href={wiseConfig.paymentLinkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141414] text-white px-5 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
                          >
                            {isFr ? 'Ouvrir Wise' : 'Open Wise'}
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}

                      {wiseConfig.usd || wiseConfig.eur ? (
                        <>
                          {/* Currency Switcher USD / EUR */}
                          {wiseConfig.usd && wiseConfig.eur && (
                            <div className="inline-flex rounded-full bg-[#F2F1ED] p-1 border border-[#D9D7D0] self-start">
                              <button
                                type="button"
                                onClick={() => setWiseCurrency('USD')}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                                  wiseCurrency === 'USD'
                                    ? 'bg-[#141414] text-white'
                                    : 'text-[#555553] hover:text-[#141414]'
                                }`}
                              >
                                {isFr ? 'Compte USD (ACH / Wire)' : 'USD Account (ACH / Wire)'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setWiseCurrency('EUR')}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                                  wiseCurrency === 'EUR'
                                    ? 'bg-[#141414] text-white'
                                    : 'text-[#555553] hover:text-[#141414]'
                                }`}
                              >
                                {isFr ? 'IBAN EUR (SEPA)' : 'EUR IBAN (SEPA)'}
                              </button>
                            </div>
                          )}

                          {/* Mandatory Transfer Reference */}
                          <div className="rounded-[18px] bg-[#E2B44F]/15 border border-[#E2B44F]/60 px-4 py-3 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[1.2px] text-[#795900]">
                                {isFr
                                  ? 'Référence obligatoire du virement'
                                  : 'Mandatory transfer reference'}
                              </p>
                              <p className="font-mono text-base font-bold text-[#141414] mt-0.5">
                                {payload.ref}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => copyValue('ref', payload.ref)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#D9D7D0] px-3.5 py-1.5 text-xs font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors shrink-0"
                            >
                              {copiedKey === 'ref' ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#795900]" aria-hidden="true" />
                                  {isFr ? 'Copié' : 'Copied'}
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  {isFr ? 'Copier' : 'Copy'}
                                </>
                              )}
                            </button>
                          </div>

                          {/* USD Bank Details */}
                          {wiseCurrency === 'USD' && wiseConfig.usd && (
                            <div className="rounded-[20px] bg-[#F7F6F2] border border-[#E5E3DC] divide-y divide-[#E5E3DC] overflow-hidden">
                              {[
                                {
                                  key: 'usd-amount',
                                  label: isFr ? 'Montant exact à envoyer' : 'Exact amount to send',
                                  value: amountFormatted,
                                  copyVal: (payload.amountCents / 100).toFixed(2),
                                },
                                {
                                  key: 'usd-holder',
                                  label: isFr ? 'Titulaire du compte' : 'Account holder',
                                  value: wiseConfig.usd.accountHolder,
                                },
                                {
                                  key: 'usd-bank',
                                  label: isFr ? 'Banque' : 'Bank name',
                                  value: wiseConfig.usd.bankName,
                                },
                                {
                                  key: 'usd-routing',
                                  label: 'ACH / Wire Routing Number',
                                  value: wiseConfig.usd.routingNumber,
                                  mono: true,
                                },
                                {
                                  key: 'usd-account',
                                  label: isFr ? 'Numéro de compte' : 'Account number',
                                  value: wiseConfig.usd.accountNumber,
                                  mono: true,
                                },
                                {
                                  key: 'usd-type',
                                  label: isFr ? 'Type de compte' : 'Account type',
                                  value: wiseConfig.usd.accountType,
                                },
                                ...(wiseConfig.usd.swiftBic
                                  ? [
                                      {
                                        key: 'usd-swift',
                                        label: 'SWIFT / BIC',
                                        value: wiseConfig.usd.swiftBic,
                                        mono: true,
                                      },
                                    ]
                                  : []),
                                ...(wiseConfig.usd.bankAddress
                                  ? [
                                      {
                                        key: 'usd-addr',
                                        label: isFr ? 'Adresse de la banque' : 'Bank address',
                                        value: wiseConfig.usd.bankAddress,
                                      },
                                    ]
                                  : []),
                              ].map((row) => (
                                <div
                                  key={row.key}
                                  className="px-4 py-3 flex items-center justify-between gap-3"
                                >
                                  <div className="min-w-0">
                                    <p className="text-[11px] uppercase tracking-[0.8px] text-[#555553]">
                                      {row.label}
                                    </p>
                                    <p
                                      className={`text-sm font-medium text-[#141414] break-all ${
                                        row.mono ? 'font-mono' : ''
                                      }`}
                                    >
                                      {row.value}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      copyValue(row.key, row.copyVal ?? row.value)
                                    }
                                    aria-label={`${isFr ? 'Copier' : 'Copy'} ${row.label}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-white border border-[#D9D7D0] px-3 py-1 text-xs font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors shrink-0"
                                  >
                                    {copiedKey === row.key ? (
                                      <Check className="w-3.5 h-3.5 text-[#795900]" aria-hidden="true" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                    )}
                                    <span>
                                      {copiedKey === row.key
                                        ? isFr
                                          ? 'Copié'
                                          : 'Copied'
                                        : isFr
                                          ? 'Copier'
                                          : 'Copy'}
                                    </span>
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* EUR SEPA IBAN Details */}
                          {wiseCurrency === 'EUR' && wiseConfig.eur && (
                            <div className="flex flex-col gap-3">
                              <p className="text-xs leading-relaxed text-[#555553] rounded-[14px] bg-[#F2F1ED] px-4 py-3">
                                {isFr
                                  ? `Pour régler en euros par virement SEPA sans frais internationaux, envoyez l’équivalent en EUR de ${amountFormatted} au taux du jour (par ex. via Wise ou votre banque européenne) en indiquant la référence ${payload.ref}.`
                                  : `To pay in euros via SEPA transfer without international wire fees, send the EUR equivalent of ${amountFormatted} at today’s rate (e.g. via Wise or your European bank) with reference ${payload.ref}.`}
                              </p>

                              <div className="rounded-[20px] bg-[#F7F6F2] border border-[#E5E3DC] divide-y divide-[#E5E3DC] overflow-hidden">
                                {[
                                  {
                                    key: 'eur-usd-ref',
                                    label: isFr ? 'Montant dû (référence USD)' : 'Amount due (USD reference)',
                                    value: amountFormatted,
                                  },
                                  {
                                    key: 'eur-holder',
                                    label: isFr ? 'Titulaire du compte' : 'Account holder',
                                    value: wiseConfig.eur.accountHolder,
                                  },
                                  {
                                    key: 'eur-bank',
                                    label: isFr ? 'Banque' : 'Bank name',
                                    value: wiseConfig.eur.bankName,
                                  },
                                  {
                                    key: 'eur-iban',
                                    label: 'IBAN (SEPA EUR)',
                                    value: wiseConfig.eur.iban,
                                    mono: true,
                                  },
                                  ...(wiseConfig.eur.bic
                                    ? [
                                        {
                                          key: 'eur-bic',
                                          label: 'BIC / SWIFT',
                                          value: wiseConfig.eur.bic,
                                          mono: true,
                                        },
                                      ]
                                    : []),
                                ].map((row) => (
                                  <div
                                    key={row.key}
                                    className="px-4 py-3 flex items-center justify-between gap-3"
                                  >
                                    <div className="min-w-0">
                                      <p className="text-[11px] uppercase tracking-[0.8px] text-[#555553]">
                                        {row.label}
                                      </p>
                                      <p
                                        className={`text-sm font-medium text-[#141414] break-all ${
                                          row.mono ? 'font-mono' : ''
                                        }`}
                                      >
                                        {row.value}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => copyValue(row.key, row.value)}
                                      aria-label={`${isFr ? 'Copier' : 'Copy'} ${row.label}`}
                                      className="inline-flex items-center gap-1 rounded-full bg-white border border-[#D9D7D0] px-3 py-1 text-xs font-medium text-[#141414] hover:bg-[#F2F1ED] transition-colors shrink-0"
                                    >
                                      {copiedKey === row.key ? (
                                        <Check className="w-3.5 h-3.5 text-[#795900]" aria-hidden="true" />
                                      ) : (
                                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                      )}
                                      <span>
                                        {copiedKey === row.key
                                          ? isFr
                                            ? 'Copié'
                                            : 'Copied'
                                          : isFr
                                            ? 'Copier'
                                            : 'Copy'}
                                      </span>
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="rounded-[16px] bg-[#F2F1ED] border border-[#D9D7D0] p-4 text-sm text-[#555553]">
                          {isFr
                            ? `Les coordonnées bancaires Wise ne sont pas encore renseignées. Écrivez-nous à ${CONTACT_EMAIL} pour les recevoir immédiatement.`
                            : `Wise bank transfer details are not yet configured. Please write to ${CONTACT_EMAIL} to receive them directly.`}
                        </div>
                      )}

                      {/* Notify owner once transfer is sent */}
                      {wiseConfig.configured && (
                        <div className="border-t border-[#EFEEEA] pt-5">
                          {wiseDeclared ? (
                            <div className="rounded-[18px] bg-[#F7F6F2] border border-[#E2B44F] p-4 flex items-start gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center shrink-0">
                                <Check className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div className="text-sm">
                                <p className="font-semibold text-[#141414]">
                                  {isFr
                                    ? 'Merci ! Votre avis de virement a été transmis.'
                                    : 'Thank you! Your transfer notice has been sent.'}
                                </p>
                                <p className="text-xs text-[#555553] mt-0.5">
                                  {isFr
                                    ? `Nous vous confirmerons définitivement votre séjour à ${payload.email} dès réception des fonds sur Wise.`
                                    : `We will email your final booking confirmation to ${payload.email} as soon as funds arrive on Wise.`}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <form
                              onSubmit={handleWiseNotify}
                              className="flex flex-col gap-3"
                            >
                              <input
                                type="text"
                                name="website"
                                value={honeypot}
                                onChange={(e) => setHoneypot(e.target.value)}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="hidden"
                              />
                              <p className="text-sm font-semibold text-[#141414]">
                                {isFr
                                  ? 'Vous avez envoyé votre virement ?'
                                  : 'Already sent your bank transfer?'}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <label className="flex flex-col gap-1">
                                  <span className="text-xs text-[#555553]">
                                    {isFr ? 'Nom du titulaire émetteur' : 'Sender account name'}
                                  </span>
                                  <input
                                    type="text"
                                    value={senderName}
                                    onChange={(e) => setSenderName(e.target.value)}
                                    autoComplete="name"
                                    className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                                  />
                                </label>
                                <label className="flex flex-col gap-1">
                                  <span className="text-xs text-[#555553]">
                                    {isFr
                                      ? 'Référence / montant EUR envoyé (optionnel)'
                                      : 'Transfer ID / EUR amount sent (optional)'}
                                  </span>
                                  <input
                                    type="text"
                                    value={transferNote}
                                    onChange={(e) => setTransferNote(e.target.value)}
                                    placeholder={isFr ? 'Ex. virement Wise #12345' : 'e.g. Wise transfer #12345'}
                                    className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                                  />
                                </label>
                              </div>

                              {wiseError && (
                                <p
                                  role="alert"
                                  className="text-xs text-[#BA1A1A] bg-[#BA1A1A]/10 rounded-[12px] px-3.5 py-2"
                                >
                                  {wiseError}
                                </p>
                              )}

                              <button
                                type="submit"
                                disabled={isNotifyingWise}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 self-start"
                              >
                                {isNotifyingWise && (
                                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                )}
                                {isFr
                                  ? `J’ai effectué le virement (${wiseCurrency})`
                                  : `I have sent the ${wiseCurrency} transfer`}
                              </button>
                            </form>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
