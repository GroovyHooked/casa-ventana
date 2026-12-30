'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Check,
  Copy,
  ExternalLink,
  KeyRound,
  Link2,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { LOGO_IMAGE_PATH, SITE_NAME } from '@/lib/site-config';
import { calculateStay, formatDisplayDate } from '@/lib/availability';
import { addDaysIso } from '@/lib/ical';
import {
  BALANCE_DUE_DAYS_BEFORE_ARRIVAL,
  formatUsdFromCents,
  type PaymentStage,
} from '@/lib/payment-config';
import type { InquiryTokenPayload } from '@/lib/payment-tokens';
import type { Locale } from '@/lib/translations';

export interface AdminIntegrationStatus {
  authConfigured: boolean;
  stripeConfigured: boolean;
  wiseUsdConfigured: boolean;
  wiseEurConfigured: boolean;
  wiseLinkConfigured: boolean;
  resendConfigured: boolean;
}

interface AdminBookingConsoleProps {
  authenticated: boolean;
  status: AdminIntegrationStatus;
  initialInquiry: InquiryTokenPayload | null;
  initialStage: PaymentStage;
  inquiryInvalid: boolean;
}

interface GeneratedLinkResult {
  ref: string;
  paymentUrl: string;
  emailSent: boolean;
  emailError?: string;
  expiresAt: string;
}

export default function AdminBookingConsole({
  authenticated: initialAuthenticated,
  status,
  initialInquiry,
  initialStage,
  inquiryInvalid,
}: AdminBookingConsoleProps) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Booking link form state (pre-filled from signed inquiry token if present)
  const [ref, setRef] = useState(initialInquiry?.ref ?? '');
  const [name, setName] = useState(initialInquiry?.name ?? '');
  const [email, setEmail] = useState(initialInquiry?.email ?? '');
  const [locale, setLocale] = useState<Locale>(initialInquiry?.locale ?? 'fr');
  const [arrival, setArrival] = useState(initialInquiry?.arrival ?? '');
  const [departure, setDeparture] = useState(initialInquiry?.departure ?? '');
  const [guests, setGuests] = useState(initialInquiry?.guests ?? '6');
  const [stage, setStage] = useState<PaymentStage>(initialStage);

  const initialTotalDollars = initialInquiry
    ? initialInquiry.totalCents / 100
    : 0;
  const computeStageAmount = (totalDollars: number, nextStage: PaymentStage) => {
    if (!Number.isFinite(totalDollars) || totalDollars <= 0) return '';
    const totalCents = Math.round(totalDollars * 100);
    const depositCents = Math.round(totalCents / 2);
    const cents =
      nextStage === 'deposit'
        ? depositCents
        : nextStage === 'balance'
          ? totalCents - depositCents
          : totalCents;
    return (cents / 100).toString();
  };

  const [totalUsd, setTotalUsd] = useState(
    initialTotalDollars > 0 ? String(initialTotalDollars) : ''
  );
  const [amountUsd, setAmountUsd] = useState(
    initialInquiry
      ? computeStageAmount(initialTotalDollars, initialStage)
      : ''
  );
  const [validDays, setValidDays] = useState(
    initialStage === 'balance' ? '14' : '7'
  );
  const [note, setNote] = useState('');

  const [formError, setFormError] = useState('');
  const [submittingMode, setSubmittingMode] = useState<
    null | 'email' | 'link_only'
  >(null);
  const [result, setResult] = useState<GeneratedLinkResult | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const calculatedStay = useMemo(
    () => (arrival && departure ? calculateStay(arrival, departure) : null),
    [arrival, departure]
  );

  const balanceDueDate = useMemo(
    () =>
      arrival && /^\d{4}-\d{2}-\d{2}$/.test(arrival)
        ? addDaysIso(arrival, -BALANCE_DUE_DAYS_BEFORE_ARRIVAL)
        : null,
    [arrival]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoggingIn) return;
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setLoginError(data?.error || 'Connexion refusée.');
        setIsLoggingIn(false);
        return;
      }

      window.location.reload();
    } catch {
      setLoginError('Erreur réseau lors de la connexion.');
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' }).catch(() => null);
    setAuthenticated(false);
    router.refresh();
  };

  const handleStageChange = (nextStage: PaymentStage) => {
    setStage(nextStage);
    const totalNum = Number(totalUsd);
    if (Number.isFinite(totalNum) && totalNum > 0) {
      setAmountUsd(computeStageAmount(totalNum, nextStage));
    }
    setValidDays(nextStage === 'balance' ? '14' : '7');
  };

  const handleTotalChange = (nextVal: string) => {
    setTotalUsd(nextVal);
    const totalNum = Number(nextVal);
    if (Number.isFinite(totalNum) && totalNum > 0) {
      setAmountUsd(computeStageAmount(totalNum, stage));
    }
  };

  const handleRecalculateFromVillaRates = () => {
    if (!calculatedStay || calculatedStay.nights <= 0) return;
    const nextTotal = String(calculatedStay.total);
    setTotalUsd(nextTotal);
    setAmountUsd(computeStageAmount(calculatedStay.total, stage));
  };

  const handleGenerate = async (sendEmail: boolean) => {
    if (submittingMode) return;
    setFormError('');
    setResult(null);
    setSubmittingMode(sendEmail ? 'email' : 'link_only');

    try {
      const res = await fetch('/api/admin/payment-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ref: ref.trim() || undefined,
          name: name.trim(),
          email: email.trim(),
          locale,
          arrival,
          departure,
          guests,
          stage,
          totalUsd: Number(totalUsd),
          amountUsd: Number(amountUsd),
          validDays: Number(validDays) || 7,
          note: note.trim(),
          sendEmail,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | (GeneratedLinkResult & { ok?: boolean; error?: string })
        | null;

      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (!res.ok || !data?.ok) {
        setFormError(data?.error || 'Impossible de générer le lien de paiement.');
        return;
      }

      setRef(data.ref);
      setResult({
        ref: data.ref,
        paymentUrl: data.paymentUrl,
        emailSent: data.emailSent,
        emailError: data.emailError,
        expiresAt: data.expiresAt,
      });
    } catch {
      setFormError('Erreur réseau. Veuillez réessayer.');
    } finally {
      setSubmittingMode(null);
    }
  };

  const copyLink = async (url: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const el = document.createElement('textarea');
        el.value = url;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore
    }
  };

  // Login Gate
  if (!authenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md rounded-[28px] bg-white border border-[#D9D7D0]/70 shadow-sm p-8 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <Image
              src={LOGO_IMAGE_PATH}
              alt=""
              width={48}
              height={48}
              sizes="48px"
              className="w-12 h-12 object-contain shrink-0"
            />
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
                {SITE_NAME} · Propriétaire
              </span>
              <h1 className="font-display text-3xl text-[#141414]">
                Validation &amp; Paiements
              </h1>
            </div>
          </div>

          {!status.authConfigured ? (
            <div className="rounded-[16px] bg-[#BA1A1A]/10 text-[#BA1A1A] p-4 text-sm leading-relaxed">
              Configurez{' '}
              <code className="font-mono font-semibold">BOOKING_SIGNING_SECRET</code>{' '}
              (min. 16 car.) et{' '}
              <code className="font-mono font-semibold">BOOKING_ADMIN_PASSWORD</code>{' '}
              (min. 8 car.) dans vos variables d’environnement pour activer cette
              console.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[#141414]">
                  Mot de passe propriétaire
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  placeholder="••••••••••••"
                  className="rounded-[16px] border border-[#D9D7D0] bg-[#F7F6F2] px-4 py-3 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              {loginError && (
                <p
                  role="alert"
                  className="text-sm text-[#BA1A1A] bg-[#BA1A1A]/10 rounded-[12px] px-3.5 py-2"
                >
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <KeyRound className="w-4 h-4 text-[#E2B44F]" aria-hidden="true" />
                )}
                Accéder à la console
              </button>
            </form>
          )}

          <Link
            href="/fr"
            className="text-xs text-center text-[#555553] hover:text-[#141414] underline underline-offset-4"
          >
            Retour au site public
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-4 sm:px-6 pt-5">
        <div className="max-w-4xl mx-auto rounded-full bg-white/95 shadow-sm border border-[#D9D7D0]/60 pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-1.5 flex items-center justify-between gap-4">
          <Link
            href="/fr"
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
            <span>{SITE_NAME} · Admin</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D9D7D0] px-3.5 py-1.5 text-xs font-medium text-[#555553] hover:text-[#141414] hover:bg-[#F2F1ED] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Déconnexion
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-10">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {/* Header & live integration readiness badges */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
                Console propriétaire · Sans base de données
              </span>
              <h1 className="font-display text-4xl text-[#141414] mt-1">
                Valider &amp; envoyer un lien de paiement
              </h1>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px] font-medium">
              {[
                { label: 'Stripe US', ok: status.stripeConfigured },
                { label: 'Wise USD', ok: status.wiseUsdConfigured },
                { label: 'Wise EUR IBAN', ok: status.wiseEurConfigured },
                { label: 'Emails Resend', ok: status.resendConfigured },
              ].map((item) => (
                <span
                  key={item.label}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${
                    item.ok
                      ? 'bg-white border-[#D9D7D0] text-[#141414]'
                      : 'bg-[#F2F1ED] border-dashed border-[#D9D7D0] text-[#555553]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      item.ok ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                  />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {inquiryInvalid && (
            <div className="rounded-[18px] bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
              Le jeton de demande dans l’URL est expiré ou invalide. Vous pouvez
              toutefois saisir les informations manuellement ci-dessous.
            </div>
          )}

          {initialInquiry && (
            <div className="rounded-[20px] bg-[#E2B44F]/15 border border-[#E2B44F]/60 px-5 py-4 flex flex-col gap-1.5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#141414]">
                  Demande pré-remplie · {initialInquiry.ref}
                </span>
                <span className="text-xs font-medium text-[#795900]">
                  Préférence client :{' '}
                  {initialInquiry.preferredMethod === 'wise'
                    ? 'Virement Wise (USD / EUR)'
                    : 'Stripe (Carte / ACH)'}
                </span>
              </div>
              {initialInquiry.options.length > 0 && (
                <p className="text-xs text-[#555553]">
                  Services demandés : {initialInquiry.options.join(', ')}
                </p>
              )}
              {initialInquiry.notes && (
                <p className="text-xs text-[#555553]">
                  Note client : « {initialInquiry.notes} »
                </p>
              )}
              <p className="text-xs text-[#795900] pt-0.5">
                Rappel : pensez à bloquer les dates sur Airbnb avant d’envoyer ce
                lien de paiement.
              </p>
            </div>
          )}

          {/* Main Card */}
          <div className="rounded-[28px] bg-white border border-[#D9D7D0]/60 shadow-sm p-6 sm:p-8 flex flex-col gap-6">
            {/* Stage Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[1.2px] text-[#555553]">
                1. Échéance à facturer
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    {
                      id: 'deposit' as const,
                      title: 'Acompte (50 %)',
                      sub: 'À la validation des dates',
                    },
                    {
                      id: 'balance' as const,
                      title: 'Solde final (50 %)',
                      sub: '30 jours avant l’arrivée',
                    },
                    {
                      id: 'full' as const,
                      title: 'Intégral (100 %)',
                      sub: 'Séjour < 30 j ou paiement unique',
                    },
                  ] as const
                ).map((item) => {
                  const active = stage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleStageChange(item.id)}
                      className={`rounded-[18px] border p-3.5 text-left transition-colors ${
                        active
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'bg-[#F7F6F2] text-[#141414] border-[#D9D7D0] hover:border-[#141414]/50'
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {item.title}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-white/75' : 'text-[#555553]'
                        }`}
                      >
                        {item.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest & Booking Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Référence (auto si vide)
                </span>
                <input
                  type="text"
                  value={ref}
                  onChange={(e) => setRef(e.target.value.toUpperCase())}
                  placeholder="FV-123456"
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm font-mono text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Nom du client
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Camille Laurent"
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Email du client
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="client@exemple.com"
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">Arrivée</span>
                <input
                  type="date"
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                  required
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">Départ</span>
                <input
                  type="date"
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                  required
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Voyageurs
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                >
                  {['1', '2', '3', '4', '5', '6'].map((g) => (
                    <option key={g} value={g}>
                      {g} {g === '1' ? 'voyageur' : 'voyageurs'}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Langue email &amp; page
                </span>
                <select
                  value={locale}
                  onChange={(e) => setLocale(e.target.value as Locale)}
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </label>
            </div>

            {calculatedStay && calculatedStay.nights > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#F7F6F2] px-4 py-2.5 text-xs text-[#555553] tabular-nums">
                <span>
                  {calculatedStay.nights} nuits ·{' '}
                  {calculatedStay.season === 'high'
                    ? 'Haute Saison (890 $/nuit)'
                    : 'Saison Verte (690 $/nuit)'}{' '}
                  = <strong>{calculatedStay.total.toLocaleString('fr-FR')} $ USD</strong>
                  {balanceDueDate && (
                    <>
                      {' '}
                      · Échéance solde (J-30) :{' '}
                      <strong>{formatDisplayDate(balanceDueDate, 'fr')}</strong>
                    </>
                  )}
                </span>
                <button
                  type="button"
                  onClick={handleRecalculateFromVillaRates}
                  className="inline-flex items-center gap-1 text-[#141414] font-semibold hover:underline"
                >
                  <RefreshCw className="w-3 h-3" aria-hidden="true" />
                  Appliquer ce tarif
                </button>
              </div>
            )}

            {/* Amounts & Validity */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Total séjour (USD)
                </span>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={totalUsd}
                  onChange={(e) => handleTotalChange(e.target.value)}
                  required
                  placeholder="4450"
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm tabular-nums text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#795900]">
                  Montant à payer sur ce lien (USD)
                </span>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amountUsd}
                  onChange={(e) => setAmountUsd(e.target.value)}
                  required
                  placeholder="2225"
                  className="rounded-[14px] border border-[#E2B44F] bg-white px-3.5 py-2.5 text-sm font-semibold tabular-nums text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#555553]">
                  Validité du lien (jours)
                </span>
                <select
                  value={validDays}
                  onChange={(e) => setValidDays(e.target.value)}
                  className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                >
                  <option value="3">3 jours</option>
                  <option value="7">7 jours (recommandé)</option>
                  <option value="14">14 jours</option>
                  <option value="30">30 jours</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#555553]">
                Note personnalisée affichée au client (optionnel)
              </span>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ex. Transfert taxi depuis Puerto Jiménez inclus, ou remarque particulière…"
                className="rounded-[14px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none resize-y"
              />
            </label>

            {formError && (
              <p
                role="alert"
                className="text-sm text-[#BA1A1A] bg-[#BA1A1A]/10 rounded-[12px] px-4 py-2.5"
              >
                {formError}
              </p>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                disabled={submittingMode !== null}
                onClick={() => handleGenerate(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-6 py-3.5 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {submittingMode === 'email' ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Mail className="w-4 h-4 text-[#E2B44F]" aria-hidden="true" />
                )}
                Envoyer le lien par email au client
              </button>

              <button
                type="button"
                disabled={submittingMode !== null}
                onClick={() => handleGenerate(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9D7D0] bg-white text-[#141414] px-5 py-3.5 text-sm font-medium hover:bg-[#F2F1ED] transition-colors disabled:opacity-60"
              >
                {submittingMode === 'link_only' ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Link2 className="w-4 h-4" aria-hidden="true" />
                )}
                Générer uniquement le lien (WhatsApp)
              </button>
            </div>
          </div>

          {/* Result card */}
          {result && (
            <div className="rounded-[24px] bg-white border border-[#E2B44F] shadow-sm p-6 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-display text-2xl text-[#141414]">
                    {result.emailSent
                      ? `Lien envoyé par email à ${email}`
                      : `Lien sécurisé prêt (${result.ref})`}
                  </h2>
                  {result.emailError && (
                    <p className="text-xs text-[#BA1A1A]">
                      L’email n’a pas pu être envoyé ({result.emailError}), mais
                      le lien ci-dessous est valide et prêt à être copié.
                    </p>
                  )}
                  <p className="text-xs text-[#555553]">
                    Montant verrouillé :{' '}
                    <strong>
                      {formatUsdFromCents(
                        Math.round(Number(amountUsd) * 100),
                        'fr',
                        { includeCode: true }
                      )}
                    </strong>{' '}
                    · Le client pourra choisir Stripe (Carte / Apple Pay / ACH) ou
                    Virement Wise (USD / IBAN EUR).
                  </p>
                </div>
              </div>

              <div className="rounded-[14px] bg-[#F7F6F2] border border-[#D9D7D0] px-3.5 py-2.5 font-mono text-xs text-[#141414] break-all">
                {result.paymentUrl}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => copyLink(result.paymentUrl)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-white px-5 py-2 text-xs font-semibold hover:opacity-90"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E2B44F]" aria-hidden="true" />
                      Lien copié !
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copier le lien
                    </>
                  )}
                </button>

                <a
                  href={result.paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D9D7D0] bg-white text-[#141414] px-5 py-2 text-xs font-medium hover:bg-[#F2F1ED]"
                >
                  Prévisualiser la page client
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {stage === 'deposit' && (
                  <button
                    type="button"
                    onClick={() => {
                      handleStageChange('balance');
                      setResult(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D9D7D0] bg-[#F7F6F2] text-[#141414] px-4 py-2 text-xs font-medium hover:bg-[#EFEEEA]"
                  >
                    Basculer sur le solde (50 %)
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
