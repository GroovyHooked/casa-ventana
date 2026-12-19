"use client";

import { useEffect, useMemo, useState } from "react";
import type { AvailabilityApiResponse } from "@/lib/availability";

export type AvailabilityStatus = "loading" | "ready" | "error";

interface CachedAvailability {
  unavailableDates: string[];
  updatedAt?: string;
  fetchedAt: number;
}

const CLIENT_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes in-memory

let cachedResult: CachedAvailability | null = null;
let inFlightRequest: Promise<CachedAvailability | null> | null = null;

async function fetchAvailability(): Promise<CachedAvailability | null> {
  if (
    cachedResult &&
    Date.now() - cachedResult.fetchedAt < CLIENT_CACHE_TTL_MS
  ) {
    return cachedResult;
  }

  if (!inFlightRequest) {
    inFlightRequest = (async () => {
      try {
        const res = await fetch("/api/availability", {
          method: "GET",
          headers: { Accept: "application/json" },
        });
        const data = (await res.json().catch(() => null)) as
          | AvailabilityApiResponse
          | null;

        if (!res.ok || !data?.ok || !Array.isArray(data.unavailableDates)) {
          return null;
        }

        const fresh: CachedAvailability = {
          unavailableDates: data.unavailableDates,
          updatedAt: data.updatedAt,
          fetchedAt: Date.now(),
        };
        cachedResult = fresh;
        return fresh;
      } catch {
        return null;
      } finally {
        inFlightRequest = null;
      }
    })();
  }

  return inFlightRequest;
}

export function useAvailability(enabled = true) {
  const [status, setStatus] = useState<AvailabilityStatus>(() =>
    cachedResult && Date.now() - cachedResult.fetchedAt < CLIENT_CACHE_TTL_MS
      ? "ready"
      : "loading",
  );
  const [unavailableDates, setUnavailableDates] = useState<string[]>(
    () => cachedResult?.unavailableDates ?? [],
  );
  const [updatedAt, setUpdatedAt] = useState<string | undefined>(
    () => cachedResult?.updatedAt,
  );

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    fetchAvailability().then((result) => {
      if (cancelled) return;
      if (result) {
        setUnavailableDates(result.unavailableDates);
        setUpdatedAt(result.updatedAt);
        setStatus("ready");
      } else {
        setUnavailableDates([]);
        setStatus("error");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const unavailableSet = useMemo(
    () => new Set(unavailableDates),
    [unavailableDates],
  );

  return {
    status,
    unavailableDates,
    unavailableSet,
    updatedAt,
  };
}
