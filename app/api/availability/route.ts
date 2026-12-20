import { NextResponse } from "next/server";
import {
  addDaysIso,
  expandRangesToDates,
  parseAirbnbIcal,
} from "@/lib/ical";
import { getTodayUtcIso } from "@/lib/availability";

export const dynamic = "force-dynamic";

const FETCH_TIMEOUT_MS = 8_000;
const SUCCESS_CACHE_CONTROL =
  "public, s-maxage=1800, stale-while-revalidate=3600";

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function GET() {
  const icalUrl = process.env.AIRBNB_ICAL_URL?.trim();

  if (!icalUrl) {
    return NextResponse.json(
      {
        ok: false,
        error: "AVAILABILITY_NOT_CONFIGURED",
        unavailableRanges: [],
        unavailableDates: [],
      },
      {
        status: 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  if (!isValidHttpUrl(icalUrl)) {
    console.error("[api/availability] Invalid AIRBNB_ICAL_URL format.");
    return NextResponse.json(
      {
        ok: false,
        error: "AVAILABILITY_INVALID_CONFIG",
        unavailableRanges: [],
        unavailableDates: [],
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const upstream = await fetch(icalUrl, {
      method: "GET",
      headers: {
        Accept: "text/calendar, text/plain;q=0.9, */*;q=0.8",
        "User-Agent": "FincaVentanas-Availability/1.0",
      },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!upstream.ok) {
      console.error(
        `[api/availability] Upstream iCal responded with HTTP ${upstream.status}.`,
      );
      return NextResponse.json(
        {
          ok: false,
          error: "AVAILABILITY_UPSTREAM_ERROR",
          unavailableRanges: [],
          unavailableDates: [],
        },
        {
          status: 502,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    const icsText = await upstream.text();

    // Keep ranges ending from yesterday UTC onward so Costa Rica (UTC-6)
    // never misses a checkout day near midnight UTC.
    const cutoffIso = addDaysIso(getTodayUtcIso(), -1);
    const unavailableRanges = parseAirbnbIcal(icsText, {
      minEndIso: cutoffIso,
    });
    const unavailableDates = expandRangesToDates(unavailableRanges);

    return NextResponse.json(
      {
        ok: true,
        source: "airbnb" as const,
        unavailableRanges,
        unavailableDates,
        updatedAt: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": SUCCESS_CACHE_CONTROL,
        },
      },
    );
  } catch (err) {
    const isAbort =
      err instanceof Error &&
      (err.name === "AbortError" || err.message.includes("aborted"));

    if (isAbort) {
      console.error("[api/availability] Upstream iCal request timed out.");
      return NextResponse.json(
        {
          ok: false,
          error: "AVAILABILITY_TIMEOUT",
          unavailableRanges: [],
          unavailableDates: [],
        },
        {
          status: 504,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    console.error("[api/availability] Failed to parse or fetch iCal feed.");
    return NextResponse.json(
      {
        ok: false,
        error: "AVAILABILITY_FETCH_FAILED",
        unavailableRanges: [],
        unavailableDates: [],
      },
      {
        status: 502,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
