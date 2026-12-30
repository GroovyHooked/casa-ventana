'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import {
  X,
  Check,
  Calendar,
  Users,
  Loader2,
  CreditCard,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { trackEvent } from '@/lib/analytics';
import { BOOKING_REF_PREFIX, LOGO_IMAGE_PATH } from '@/lib/site-config';
import type { ConciergeOptionId } from '@/lib/translations';
import {
  calculateStay,
  formatDisplayDate,
  rangeOverlapsUnavailable,
} from '@/lib/availability';
import {
  computePaymentBreakdown,
  formatUsdFromCents,
  type PreferredPaymentMethod,
} from '@/lib/payment-config';
import { useAvailability } from '@/hooks/use-availability';
import AvailabilityCalendar from './AvailabilityCalendar';

type GuestCount = '1' | '2' | '3' | '4' | '5' | '6';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
  initialArrival?: string;
  initialDeparture?: string;
}

interface InquirySummary {
  reference: string;
  arrival: string;
  departure: string;
  nights: number;
  guests: GuestCount;
  email: string;
  name: string;
  estimatedTotal: number;
  depositCents: number;
  balanceCents: number;
  balanceDueDate: string;
  isWithinBalanceWindow: boolean;
  preferredPaymentMethod: PreferredPaymentMethod;
  options: ConciergeOptionId[];
}

export default function BookingModal({
  isOpen,
  onClose,
  initialSubject = '',
  initialArrival = '',
  initialDeparture = '',
}: BookingModalProps) {
  const { locale, t } = useLanguage();
  const { status: availabilityStatus, unavailableSet } = useAvailability(isOpen);
  const [arrival, setArrival] = useState(initialArrival);
  const [departure, setDeparture] = useState(initialDeparture);
  const [guests, setGuests] = useState<GuestCount>('6');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState(initialSubject);
  const [preferredPaymentMethod, setPreferredPaymentMethod] =
    useState<PreferredPaymentMethod>('stripe');
  const [selectedOptions, setSelectedOptions] = useState<ConciergeOptionId[]>(
    []
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot anti-spam
  const [submitted, setSubmitted] = useState<InquirySummary | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const estimate = useMemo(() => {
    const stay = calculateStay(arrival, departure);
    if (!stay) return null;
    const payment = computePaymentBreakdown(stay.total, arrival);
    return {
      ...stay,
      ...payment,
      seasonLabel:
        stay.season === 'high'
          ? t.bookingModal.highSeason
          : t.bookingModal.greenSeason,
    };
  }, [arrival, departure, t.bookingModal.highSeason, t.bookingModal.greenSeason]);

  if (!isOpen) return null;

  const numberLocale = locale === 'fr' ? 'fr-FR' : 'en-US';
  const formatPrice = (amount: number) =>
    locale === 'fr'
      ? `${amount.toLocaleString(numberLocale)} $`
      : `$${amount.toLocaleString(numberLocale)}`;

  const toggleOption = (opt: ConciergeOptionId) => {
    setSelectedOptions((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    if (!arrival || !departure) {
      setErrorMsg(t.bookingModal.errors.missingDates);
      return;
    }

    if (!estimate || estimate.nights <= 0) {
      setErrorMsg(t.bookingModal.errors.invalidDates);
      return;
    }

    if (!estimate.meetsMinStay) {
      setErrorMsg(
        estimate.season === 'high'
          ? t.bookingModal.errors.minStayHigh
          : t.bookingModal.errors.minStayGreen
      );
      return;
    }

    if (
      availabilityStatus === 'ready' &&
      rangeOverlapsUnavailable(arrival, departure, unavailableSet)
    ) {
      setErrorMsg(t.bookingModal.errors.overlapUnavailable);
      return;
    }

    if (!name.trim()) {
      setErrorMsg(t.bookingModal.errors.missingName);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg(t.bookingModal.errors.invalidEmail);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          arrival,
          departure,
          guests,
          name: name.trim(),
          email: email.trim(),
          notes: notes.trim(),
          options: selectedOptions,
          preferredPaymentMethod,
          locale,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reference?: string;
        nights?: number;
        estimatedTotal?: number;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setErrorMsg(data?.error || t.bookingModal.errors.sendFailed);
        return;
      }

      const finalTotal = data.estimatedTotal ?? estimate.total;
      const finalPayment = computePaymentBreakdown(finalTotal, arrival);

      const summary: InquirySummary = {
        reference:
          data.reference ||
          `${BOOKING_REF_PREFIX}-${Math.floor(100000 + Math.random() * 900000)}`,
        arrival,
        departure,
        nights: data.nights ?? estimate.nights,
        guests,
        email: email.trim(),
        name: name.trim(),
        estimatedTotal: finalTotal,
        depositCents: finalPayment.depositCents,
        balanceCents: finalPayment.balanceCents,
        balanceDueDate: finalPayment.balanceDueDate,
        isWithinBalanceWindow: finalPayment.isWithinBalanceWindow,
        preferredPaymentMethod,
        options: selectedOptions,
      };

      try {
        window.localStorage.setItem(
          'finca_ventanas_last_inquiry',
          JSON.stringify(summary)
        );
      } catch {
        // Ignore storage quota errors in restricted frames
      }

      trackEvent('booking_inquiry_submitted', {
        locale,
        nights: summary.nights,
        guests: Number(summary.guests),
        value: summary.estimatedTotal,
        currency: 'USD',
      });

      setSubmitted(summary);
    } catch {
      setErrorMsg(t.bookingModal.errors.sendFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submittedGuestLabel =
    t.bookingModal.guestOptions.find((g) => g.value === submitted?.guests)
      ?.label ?? '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-[28px] bg-white p-6 sm:p-8 shadow-xl relative my-auto">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3.5">
            <Image
              src={LOGO_IMAGE_PATH}
              alt=""
              width={56}
              height={56}
              sizes="56px"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0"
            />
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#555553]">
                {t.bookingModal.eyebrow}
              </span>
              <h2
                id="booking-modal-title"
                className="font-display text-3xl sm:text-4xl text-[#141414]"
              >
                {t.bookingModal.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.bookingModal.closeAriaLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D9D7D0] text-[#141414] hover:bg-[#F2F1ED] transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {/* Champ honeypot anti-spam masqué */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <AvailabilityCalendar
              arrival={arrival}
              departure={departure}
              onChange={({ arrival: nextArrival, departure: nextDeparture }) => {
                setArrival(nextArrival);
                setDeparture(nextDeparture);
                setErrorMsg('');
              }}
              unavailableSet={unavailableSet}
              status={availabilityStatus}
              variant="light"
              monthsToShow={1}
              compact
            />

            {estimate && estimate.nights > 0 && (
              <div className="rounded-[18px] bg-[#F2F1ED] border border-[#D9D7D0]/70 px-4 py-3.5 flex flex-col gap-2 text-sm tabular-nums">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[#555553]">
                    {estimate.nights}{' '}
                    {estimate.nights > 1
                      ? t.bookingModal.nightPlural
                      : t.bookingModal.nightSingular}{' '}
                    · {estimate.seasonLabel} ({formatPrice(estimate.rate)}{' '}
                    {t.ratesSection.perNight})
                  </span>
                  <span className="font-semibold text-[#141414]">
                    {t.bookingModal.estimatePrefix} {formatPrice(estimate.total)} USD
                  </span>
                </div>

                {estimate.isWithinBalanceWindow ? (
                  <p className="text-xs text-[#795900] border-t border-[#D9D7D0]/70 pt-2">
                    {t.bookingModal.balanceImmediateNote}
                  </p>
                ) : (
                  <div className="border-t border-[#D9D7D0]/70 pt-2 flex flex-col gap-1 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#555553]">
                        {t.bookingModal.depositLabel}
                      </span>
                      <span className="font-semibold text-[#795900]">
                        {formatUsdFromCents(estimate.depositCents, locale, {
                          includeCode: true,
                        })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#555553]">
                        {t.bookingModal.balanceLabel} (
                        {formatDisplayDate(estimate.balanceDueDate, locale, {
                          short: true,
                        })}
                        )
                      </span>
                      <span className="font-medium text-[#141414]">
                        {formatUsdFromCents(estimate.balanceCents, locale, {
                          includeCode: true,
                        })}
                      </span>
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-[#555553] flex items-center gap-1.5 pt-0.5">
                  <ShieldCheck
                    className="w-3.5 h-3.5 text-[#795900] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.bookingModal.cancellationShortNote}</span>
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[#141414]">
                  {t.bookingModal.fullName}
                </span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.bookingModal.namePlaceholder}
                  required
                  className="rounded-[16px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[#141414]">
                  {t.bookingModal.email}
                </span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.bookingModal.emailPlaceholder}
                  required
                  className="rounded-[16px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[#141414]">
                  {t.bookingModal.guestsLabel}
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value as GuestCount)}
                  className="rounded-[16px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                >
                  {t.bookingModal.guestOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[#141414]">
                  {t.bookingModal.notesLabel}
                </span>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.bookingModal.notesPlaceholder}
                  className="rounded-[16px] border border-[#D9D7D0] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                />
              </label>
            </div>

            {/* Préférence de moyen de paiement après validation */}
            <div className="flex flex-col gap-2 pt-0.5">
              <span
                id="payment-pref-label"
                className="text-sm font-medium text-[#141414]"
              >
                {t.bookingModal.paymentPreferenceLabel}
              </span>
              <div
                role="radiogroup"
                aria-labelledby="payment-pref-label"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {(
                  [
                    {
                      id: 'stripe' as const,
                      Icon: CreditCard,
                      copy: t.bookingModal.paymentMethods.stripe,
                    },
                    {
                      id: 'wise' as const,
                      Icon: Landmark,
                      copy: t.bookingModal.paymentMethods.wise,
                    },
                  ] as const
                ).map(({ id, Icon, copy }) => {
                  const selected = preferredPaymentMethod === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setPreferredPaymentMethod(id)}
                      className={`text-left rounded-[16px] border px-3.5 py-2.5 transition-colors flex items-start gap-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] ${
                        selected
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'bg-[#F7F6F2] text-[#141414] border-[#D9D7D0] hover:border-[#141414]/50'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          selected ? 'text-[#E2B44F]' : 'text-[#555553]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-semibold leading-tight">
                          {copy.label}
                        </span>
                        <span
                          className={`text-[11px] leading-snug ${
                            selected ? 'text-white/75' : 'text-[#555553]'
                          }`}
                        >
                          {copy.hint}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-0.5">
              <span className="text-sm font-medium text-[#141414]">
                {t.bookingModal.servicesLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {t.bookingModal.conciergeOptions.map((opt) => {
                  const active = selectedOptions.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleOption(opt.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        active
                          ? 'bg-[#141414] text-white border-[#141414]'
                          : 'bg-[#F7F6F2] text-[#555553] border-[#D9D7D0] hover:text-[#141414]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-sm text-[#BA1A1A] bg-[#BA1A1A]/10 rounded-[12px] px-3.5 py-2"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] text-white px-6 py-3.5 text-sm font-medium hover:opacity-90 transition-opacity duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting && (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              )}
              {isSubmitting ? t.bookingModal.submitting : t.bookingModal.submit}
            </button>

            <p className="text-[11px] text-center text-[#555553]">
              {t.bookingModal.noImmediateChargeNote}
            </p>
          </form>
        ) : (
          <div className="py-4 text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E2B44F] text-[#261A00] flex items-center justify-center">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[1.5px] text-[#795900] tabular-nums">
                {t.bookingModal.success.referencePrefix} {submitted.reference}
              </span>
              <h3 className="font-display text-3xl text-[#141414]">
                {t.bookingModal.success.title}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[#555553] max-w-md">
              {t.bookingModal.success.messageBeforeName} {submitted.name}
              {t.bookingModal.success.messageAfterName}{' '}
              <span className="font-medium text-[#141414]">{submitted.email}</span>{' '}
              {t.bookingModal.success.messageAfterEmail}
            </p>

            <div className="w-full rounded-[20px] bg-[#F7F6F2] border border-[#D9D7D0]/70 p-4 text-left text-sm flex flex-col gap-2 tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#555553]">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {t.bookingModal.success.stayLabel} ({submitted.nights}{' '}
                  {submitted.nights > 1
                    ? t.bookingModal.nightPlural
                    : t.bookingModal.nightSingular}
                  )
                </span>
                <span className="font-medium text-[#141414]">
                  {formatDisplayDate(submitted.arrival, locale, { short: true })}{' '}
                  →{' '}
                  {formatDisplayDate(submitted.departure, locale, { short: true })}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#555553]">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  {t.bookingModal.success.occupancyLabel}
                </span>
                <span className="font-medium text-[#141414]">
                  {submittedGuestLabel}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#555553]">
                  {t.bookingModal.success.paymentMethodLabel}
                </span>
                <span className="font-medium text-[#141414]">
                  {t.bookingModal.paymentMethods[submitted.preferredPaymentMethod].label}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#D9D7D0]">
                <span className="text-[#555553]">
                  {t.bookingModal.success.estimateLabel}
                </span>
                <span className="font-semibold text-[#141414]">
                  {formatPrice(submitted.estimatedTotal)} USD
                </span>
              </div>
              {!submitted.isWithinBalanceWindow && (
                <>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#555553]">
                      {t.bookingModal.success.depositLabel}
                    </span>
                    <span className="font-semibold text-[#795900]">
                      {formatUsdFromCents(submitted.depositCents, locale, {
                        includeCode: true,
                      })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#555553]">
                      {t.bookingModal.success.balanceLabel} (
                      {formatDisplayDate(submitted.balanceDueDate, locale, {
                        short: true,
                      })}
                      )
                    </span>
                    <span className="text-[#141414]">
                      {formatUsdFromCents(submitted.balanceCents, locale, {
                        includeCode: true,
                      })}
                    </span>
                  </div>
                </>
              )}
            </div>

            <p className="text-xs leading-relaxed text-[#555553] max-w-md">
              {t.bookingModal.success.nextStepNote}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {t.bookingModal.success.close}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
