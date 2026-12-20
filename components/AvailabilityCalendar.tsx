"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import {
  formatDisplayDate,
  getMinNightsForDate,
  getSeasonForDate,
  getTodayIso,
  rangeOverlapsUnavailable,
} from "@/lib/availability";
import { diffDaysIso } from "@/lib/ical";
import type { AvailabilityStatus } from "@/hooks/use-availability";

interface AvailabilityCalendarProps {
  arrival: string;
  departure: string;
  onChange: (range: { arrival: string; departure: string }) => void;
  unavailableSet: ReadonlySet<string>;
  status: AvailabilityStatus;
  variant?: "light" | "dark";
  monthsToShow?: 1 | 2;
  compact?: boolean;
}

const MAX_MONTHS_AHEAD = 18;

const WEEKDAYS_FR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface MonthDescriptor {
  year: number;
  month: number; // 0..11
}

function addMonths(base: MonthDescriptor, offset: number): MonthDescriptor {
  const date = new Date(Date.UTC(base.year, base.month + offset, 1));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth(),
  };
}

function buildMonthGrid(
  year: number,
  month: number,
  weekStartsOnMonday: boolean,
): (string | null)[] {
  const firstDayOfWeek = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0=Sun..6=Sat
  const leadingBlanks = weekStartsOnMonday
    ? (firstDayOfWeek + 6) % 7
    : firstDayOfWeek;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const cells: (string | null)[] = [];
  for (let i = 0; i < leadingBlanks; i++) {
    cells.push(null);
  }
  const mm = String(month + 1).padStart(2, "0");
  for (let day = 1; day <= daysInMonth; day++) {
    const dd = String(day).padStart(2, "0");
    cells.push(`${year}-${mm}-${dd}`);
  }
  return cells;
}

function formatMonthTitle(
  year: number,
  month: number,
  locale: "fr" | "en",
): string {
  const date = new Date(Date.UTC(year, month, 1));
  const raw = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export default function AvailabilityCalendar({
  arrival,
  departure,
  onChange,
  unavailableSet,
  status,
  variant = "light",
  monthsToShow = 1,
  compact = false,
}: AvailabilityCalendarProps) {
  const { locale, t } = useLanguage();
  const todayIso = useMemo(() => getTodayIso(), []);
  const currentMonthBase = useMemo<MonthDescriptor>(() => {
    const [y, m] = todayIso.split("-").map(Number);
    return { year: y, month: m - 1 };
  }, [todayIso]);

  const [monthOffset, setMonthOffset] = useState<number>(() => {
    if (!arrival) return 0;
    const [ay, am] = arrival.split("-").map(Number);
    const diff =
      (ay - currentMonthBase.year) * 12 + (am - 1 - currentMonthBase.month);
    return Math.max(0, Math.min(MAX_MONTHS_AHEAD, diff));
  });
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>("");

  const isDark = variant === "dark";
  const weekStartsOnMonday = locale === "fr";
  const weekdays = weekStartsOnMonday ? WEEKDAYS_FR : WEEKDAYS_EN;

  const displayedMonths = useMemo(() => {
    const first = addMonths(currentMonthBase, monthOffset);
    if (monthsToShow === 2) {
      return [first, addMonths(currentMonthBase, monthOffset + 1)];
    }
    return [first];
  }, [currentMonthBase, monthOffset, monthsToShow]);

  const selectingDeparture = Boolean(arrival && !departure);

  const activeMinNights = useMemo(
    () => (arrival ? getMinNightsForDate(arrival) : null),
    [arrival],
  );
  const activeSeason = useMemo(
    () => (arrival ? getSeasonForDate(arrival) : null),
    [arrival],
  );

  const handleDayClick = (iso: string) => {
    if (iso < todayIso) return;

    // Starting a fresh selection (no arrival yet, or full range already selected)
    if (!arrival || (arrival && departure)) {
      if (unavailableSet.has(iso)) return;
      setFeedbackMsg("");
      onChange({ arrival: iso, departure: "" });
      return;
    }

    // Selecting departure (arrival is set, departure is empty)
    if (iso <= arrival) {
      // Restart from clicked date if available
      if (unavailableSet.has(iso)) return;
      setFeedbackMsg("");
      onChange({ arrival: iso, departure: "" });
      return;
    }

    // Check overlap across occupied nights [arrival, iso)
    // Note: iso itself may be an unavailable night (next guest's check-in)
    // and that is ALLOWED as our checkout date as long as all nights strictly
    // before iso are free!
    if (rangeOverlapsUnavailable(arrival, iso, unavailableSet)) {
      setFeedbackMsg(t.availability.overlapError);
      return;
    }

    const nights = diffDaysIso(arrival, iso);
    const minNights = getMinNightsForDate(arrival);
    if (nights < minNights) {
      const season = getSeasonForDate(arrival);
      setFeedbackMsg(
        season === "high"
          ? t.availability.minStayHighError
          : t.availability.minStayGreenError,
      );
      return;
    }

    setFeedbackMsg("");
    onChange({ arrival, departure: iso });
  };

  // Preview range while hovering during departure selection
  const previewEnd = useMemo(() => {
    if (!selectingDeparture || !hoveredDate || hoveredDate <= arrival) {
      return null;
    }
    if (rangeOverlapsUnavailable(arrival, hoveredDate, unavailableSet)) {
      return null;
    }
    return hoveredDate;
  }, [selectingDeparture, hoveredDate, arrival, unavailableSet]);

  const effectiveEnd = departure || previewEnd;

  const canGoPrev = monthOffset > 0;
  const canGoNext = monthOffset < MAX_MONTHS_AHEAD;

  const containerCls = isDark
    ? "rounded-[24px] bg-white/[0.04] border border-white/10 p-4 sm:p-6 text-white"
    : "rounded-[20px] bg-[#F7F6F2] border border-[#D9D7D0] p-3.5 sm:p-4 text-[#141414]";

  const navBtnCls = isDark
    ? "inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 text-white/90 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    : "inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#D9D7D0] bg-white text-[#141414] hover:bg-[#F2F1ED] disabled:opacity-35 disabled:cursor-not-allowed transition-colors";

  return (
    <div className={containerCls}>
      {/* Top bar: selected arrival/departure summary + clear + month nav */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-current/10">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div
            className={`rounded-full px-3 py-1 tabular-nums ${
              isDark
                ? "bg-white/10 text-white"
                : "bg-white border border-[#D9D7D0] text-[#141414]"
            }`}
          >
            <span className={isDark ? "text-white/60" : "text-[#555553]"}>
              {t.bookingModal.arrival}:{" "}
            </span>
            <span className="font-medium">
              {arrival
                ? formatDisplayDate(arrival, locale, { short: true })
                : "—"}
            </span>
          </div>
          <div
            className={`rounded-full px-3 py-1 tabular-nums ${
              isDark
                ? "bg-white/10 text-white"
                : "bg-white border border-[#D9D7D0] text-[#141414]"
            }`}
          >
            <span className={isDark ? "text-white/60" : "text-[#555553]"}>
              {t.bookingModal.departure}:{" "}
            </span>
            <span className="font-medium">
              {departure
                ? formatDisplayDate(departure, locale, { short: true })
                : "—"}
            </span>
          </div>

          {(arrival || departure) && (
            <button
              type="button"
              onClick={() => {
                setFeedbackMsg("");
                onChange({ arrival: "", departure: "" });
              }}
              className={`text-xs underline underline-offset-2 px-1 transition-colors ${
                isDark
                  ? "text-white/70 hover:text-white"
                  : "text-[#555553] hover:text-[#141414]"
              }`}
            >
              {t.availability.clearDates}
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMonthOffset((m) => Math.max(0, m - 1))}
            disabled={!canGoPrev}
            aria-label={t.availability.prevMonthAria}
            className={navBtnCls}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              setMonthOffset((m) => Math.min(MAX_MONTHS_AHEAD, m + 1))
            }
            disabled={!canGoNext}
            aria-label={t.availability.nextMonthAria}
            className={navBtnCls}
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Loading / Fallback banner */}
      {status === "loading" && (
        <div
          className={`flex items-center gap-2 text-xs mb-3 ${
            isDark ? "text-white/70" : "text-[#555553]"
          }`}
        >
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
          <span>{t.availability.loadingNotice}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-[14px] px-3 py-2 text-xs mb-3 ${
            isDark
              ? "bg-[#E2B44F]/15 text-[#F5D68A] border border-[#E2B44F]/30"
              : "bg-[#E2B44F]/15 text-[#5E4400] border border-[#E2B44F]/40"
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.availability.fallbackNotice}</span>
        </div>
      )}

      {/* Months grid */}
      <div
        className={
          monthsToShow === 2
            ? "grid grid-cols-1 md:grid-cols-2 gap-6"
            : "grid grid-cols-1"
        }
        onMouseLeave={() => setHoveredDate(null)}
      >
        {displayedMonths.map(({ year, month }) => {
          const cells = buildMonthGrid(year, month, weekStartsOnMonday);
          const monthTitle = formatMonthTitle(year, month, locale);

          return (
            <div key={`${year}-${month}`} className="flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <h3
                  className={`font-display ${
                    compact ? "text-lg" : "text-xl"
                  } ${isDark ? "text-white" : "text-[#141414]"}`}
                >
                  {monthTitle}
                </h3>
                {activeMinNights && selectingDeparture && (
                  <span
                    className={`text-[11px] font-medium ${
                      isDark ? "text-[#E2B44F]" : "text-[#795900]"
                    }`}
                  >
                    {activeSeason === "high"
                      ? t.availability.minStayHighHint
                      : t.availability.minStayGreenHint}
                  </span>
                )}
              </div>

              {/* Weekday headers */}
              <div className="grid grid-cols-7 gap-1 text-center">
                {weekdays.map((wd) => (
                  <span
                    key={wd}
                    className={`text-[11px] font-medium py-1 ${
                      isDark ? "text-white/50" : "text-[#555553]"
                    }`}
                  >
                    {wd}
                  </span>
                ))}
              </div>

              {/* Day cells */}
              <div className="grid grid-cols-7 gap-1">
                {cells.map((iso, idx) => {
                  if (!iso) {
                    return <div key={`blank-${idx}`} aria-hidden="true" />;
                  }

                  const dayNum = Number(iso.slice(8, 10));
                  const isPast = iso < todayIso;
                  const isToday = iso === todayIso;
                  const isUnavailableNight = unavailableSet.has(iso);

                  const isStart = iso === arrival;
                  const isEnd = iso === departure;
                  const isInSelectedRange = Boolean(
                    arrival &&
                      effectiveEnd &&
                      iso > arrival &&
                      iso < effectiveEnd,
                  );
                  const isPreviewEnd =
                    !departure && Boolean(previewEnd && iso === previewEnd);

                  // Can this unavailable night still be clicked as a checkout day?
                  const canBeCheckoutOnly =
                    selectingDeparture &&
                    isUnavailableNight &&
                    !isPast &&
                    iso > arrival &&
                    !rangeOverlapsUnavailable(arrival, iso, unavailableSet);

                  // If selecting departure, block dates that would cross an unavailable night
                  const crossesUnavailable =
                    selectingDeparture &&
                    !isPast &&
                    iso > arrival &&
                    rangeOverlapsUnavailable(arrival, iso, unavailableSet);

                  const isDisabled =
                    isPast ||
                    (isUnavailableNight && !canBeCheckoutOnly) ||
                    (selectingDeparture && crossesUnavailable && isUnavailableNight);

                  let cellCls =
                    "relative flex items-center justify-center rounded-full text-xs sm:text-sm tabular-nums transition-colors select-none ";
                  cellCls += compact ? "h-8 w-full " : "h-9 w-full ";

                  if (isStart || isEnd) {
                    cellCls += isDark
                      ? "bg-[#E2B44F] text-[#261A00] font-semibold shadow-sm "
                      : "bg-[#141414] text-white font-semibold shadow-sm ";
                  } else if (isPreviewEnd) {
                    cellCls += isDark
                      ? "bg-[#E2B44F]/75 text-[#261A00] font-semibold "
                      : "bg-[#141414]/80 text-white font-semibold ";
                  } else if (isInSelectedRange) {
                    cellCls += isDark
                      ? "bg-[#E2B44F]/20 text-white "
                      : "bg-[#E2B44F]/25 text-[#141414] ";
                  } else if (isPast) {
                    cellCls += isDark
                      ? "text-white/20 cursor-not-allowed "
                      : "text-[#141414]/25 cursor-not-allowed ";
                  } else if (canBeCheckoutOnly) {
                    cellCls += isDark
                      ? "text-white/75 border border-dashed border-[#E2B44F]/60 hover:bg-[#E2B44F]/25 cursor-pointer "
                      : "text-[#141414]/80 border border-dashed border-[#795900]/50 hover:bg-[#E2B44F]/25 cursor-pointer ";
                  } else if (isUnavailableNight) {
                    cellCls += isDark
                      ? "bg-white/[0.04] text-white/30 line-through cursor-not-allowed "
                      : "bg-[#E9E8E4]/80 text-[#555553]/50 line-through cursor-not-allowed ";
                  } else if (crossesUnavailable) {
                    cellCls += isDark
                      ? "text-white/35 hover:bg-white/10 cursor-pointer "
                      : "text-[#555553]/60 hover:bg-[#EFEEEA] cursor-pointer ";
                  } else {
                    cellCls += isDark
                      ? "text-white/90 hover:bg-white/15 cursor-pointer "
                      : "text-[#141414] hover:bg-[#E9E8E4] cursor-pointer ";
                  }

                  if (isToday && !isStart && !isEnd) {
                    cellCls += isDark
                      ? "ring-1 ring-[#E2B44F]/70 "
                      : "ring-1 ring-[#141414]/40 ";
                  }

                  const ariaLabel = canBeCheckoutOnly
                    ? `${formatDisplayDate(iso, locale)} — ${t.availability.checkoutOnlyLabel}`
                    : isUnavailableNight
                      ? `${formatDisplayDate(iso, locale)} — ${t.availability.legendUnavailable}`
                      : formatDisplayDate(iso, locale);

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleDayClick(iso)}
                      onMouseEnter={() => setHoveredDate(iso)}
                      aria-label={ariaLabel}
                      aria-pressed={isStart || isEnd}
                      title={
                        canBeCheckoutOnly
                          ? t.availability.checkoutOnlyLabel
                          : undefined
                      }
                      className={cellCls}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline validation feedback (min stay or overlap) */}
      {feedbackMsg && (
        <p
          role="alert"
          className={`mt-3 text-xs rounded-[12px] px-3 py-2 ${
            isDark
              ? "bg-[#E2B44F]/15 text-[#F5D68A] border border-[#E2B44F]/30"
              : "bg-[#BA1A1A]/10 text-[#BA1A1A]"
          }`}
        >
          {feedbackMsg}
        </p>
      )}

      {/* Legend + prompt hint */}
      <div
        className={`mt-3 pt-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 text-[11px] ${
          isDark ? "text-white/65" : "text-[#555553]"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`w-2.5 h-2.5 rounded-full border ${
                isDark
                  ? "bg-transparent border-white/40"
                  : "bg-white border-[#D9D7D0]"
              }`}
              aria-hidden="true"
            />
            {t.availability.legendAvailable}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isDark ? "bg-white/20" : "bg-[#D9D7D0]"
              }`}
              aria-hidden="true"
            />
            {t.availability.legendUnavailable}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isDark ? "bg-[#E2B44F]" : "bg-[#141414]"
              }`}
              aria-hidden="true"
            />
            {t.availability.legendSelected}
          </span>
        </div>

        <span>
          {!arrival
            ? t.availability.selectArrivalHint
            : !departure
              ? t.availability.selectDepartureHint
              : null}
        </span>
      </div>

      {/* Discreet Airbnb sync mention */}
      <p
        className={`mt-2.5 flex items-start gap-1.5 text-[11px] leading-relaxed ${
          isDark ? "text-white/55" : "text-[#555553]"
        }`}
      >
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.availability.syncNotice}</span>
      </p>
    </div>
  );
}
