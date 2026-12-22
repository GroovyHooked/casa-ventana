/**
 * Shared availability, season, minimum-stay, and date-range helpers used by
 * both the booking calendar UI and server-side booking validation.
 */

import { addDaysIso, diffDaysIso, type UnavailableRange } from "./ical";

export type { UnavailableRange };

export type SeasonType = "high" | "green";

export interface StayCalculation {
  nights: number;
  season: SeasonType;
  minNights: number;
  rate: number;
  total: number;
  meetsMinStay: boolean;
}

export interface AvailabilityApiResponse {
  ok: boolean;
  source?: "airbnb";
  unavailableRanges: UnavailableRange[];
  unavailableDates: string[];
  updatedAt?: string;
  error?: string;
}

export const HIGH_SEASON_MIN_NIGHTS = 3;
export const GREEN_SEASON_MIN_NIGHTS = 3;
export const HIGH_SEASON_RATE = 890;
export const GREEN_SEASON_RATE = 690;

/**
 * Returns today's date as YYYY-MM-DD in local time (client) or UTC (server).
 */
export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Returns today's date in UTC as YYYY-MM-DD (safe for server filtering).
 */
export function getTodayUtcIso(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  return (
    check.getUTCFullYear() === y &&
    check.getUTCMonth() === m - 1 &&
    check.getUTCDate() === d
  );
}

/**
 * High season: December (12) through April (4).
 * Green season: May (5) through November (11).
 */
export function getSeasonForDate(isoDate: string): SeasonType {
  const month = Number(isoDate.slice(5, 7)); // 1..12
  return month === 12 || month <= 4 ? "high" : "green";
}

export function getMinNightsForDate(isoDate: string): number {
  return getSeasonForDate(isoDate) === "high"
    ? HIGH_SEASON_MIN_NIGHTS
    : GREEN_SEASON_MIN_NIGHTS;
}

export function calculateStay(
  arrival: string,
  departure: string,
): StayCalculation | null {
  if (!isValidIsoDate(arrival) || !isValidIsoDate(departure)) return null;
  const nights = diffDaysIso(arrival, departure);
  const season = getSeasonForDate(arrival);
  const minNights =
    season === "high" ? HIGH_SEASON_MIN_NIGHTS : GREEN_SEASON_MIN_NIGHTS;
  const rate = season === "high" ? HIGH_SEASON_RATE : GREEN_SEASON_RATE;

  return {
    nights,
    season,
    minNights,
    rate,
    total: nights > 0 ? nights * rate : 0,
    meetsMinStay: nights >= minNights,
  };
}

/**
 * Returns true if any occupied night in [arrival, departure) is unavailable.
 * Note: `departure` itself is exclusive (a guest can check out on the day
 * another guest checks in).
 */
export function rangeOverlapsUnavailable(
  arrival: string,
  departure: string,
  unavailableSet: ReadonlySet<string>,
): boolean {
  if (!isValidIsoDate(arrival) || !isValidIsoDate(departure)) return false;
  const nights = diffDaysIso(arrival, departure);
  if (nights <= 0) return false;

  for (let i = 0; i < nights; i++) {
    const night = addDaysIso(arrival, i);
    if (unavailableSet.has(night)) {
      return true;
    }
  }
  return false;
}

/**
 * Formats a YYYY-MM-DD date string for display in French or English without
 * timezone drift.
 */
export function formatDisplayDate(
  isoDate: string,
  locale: "fr" | "en",
  options?: { short?: boolean },
): string {
  if (!isValidIsoDate(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    day: "numeric",
    month: options?.short ? "short" : "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
