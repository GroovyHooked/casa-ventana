/**
 * Pure TypeScript RFC 5545 iCal parser focused on extracting unavailable date
 * ranges (DTSTART inclusive, DTEND exclusive) without timezone shifts and
 * without exposing any personal data, summaries, or pricing.
 */

export interface UnavailableRange {
  /** Inclusive check-in / first blocked night (YYYY-MM-DD) */
  start: string;
  /** Exclusive check-out / first free day after the block (YYYY-MM-DD) */
  end: string;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Add `days` calendar days to a YYYY-MM-DD date string using UTC arithmetic
 * so DST and local timezone offsets can never shift the calendar day.
 */
export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Compute whole-day difference (end - start) between two YYYY-MM-DD strings.
 */
export function diffDaysIso(startIso: string, endIso: string): number {
  const [sy, sm, sd] = startIso.split("-").map(Number);
  const [ey, em, ed] = endIso.split("-").map(Number);
  const startMs = Date.UTC(sy, sm - 1, sd);
  const endMs = Date.UTC(ey, em - 1, ed);
  return Math.round((endMs - startMs) / 86_400_000);
}

/**
 * Unfold RFC 5545 folded lines (CRLF or LF followed by a single space or tab).
 */
function unfoldIcalLines(raw: string): string[] {
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const unfolded = normalized.replace(/\n[ \t]/g, "");
  return unfolded.split("\n");
}

/**
 * Parse an iCal date or date-time value into a YYYY-MM-DD calendar date string.
 * Supports:
 * - YYYYMMDD (e.g. DTSTART;VALUE=DATE:20260510)
 * - YYYYMMDDTHHMMSS / YYYYMMDDTHHMMSSZ (extracts the calendar date portion)
 */
function parseIcalDateValue(rawValue: string): string | null {
  const trimmed = rawValue.trim();
  const match = /^(\d{4})(\d{2})(\d{2})(?:T\d{6}Z?)?$/.exec(trimmed);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  // Verify calendar validity (e.g. reject Feb 30)
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return `${match[1]}-${match[2]}-${match[3]}`;
}

/**
 * Merge overlapping or adjacent [start, end) ranges and return them sorted.
 */
export function mergeUnavailableRanges(
  ranges: UnavailableRange[],
): UnavailableRange[] {
  const valid = ranges
    .filter(
      (r) =>
        ISO_DATE_RE.test(r.start) &&
        ISO_DATE_RE.test(r.end) &&
        r.start < r.end,
    )
    .sort((a, b) =>
      a.start !== b.start
        ? a.start.localeCompare(b.start)
        : a.end.localeCompare(b.end),
    );

  if (valid.length === 0) return [];

  const merged: UnavailableRange[] = [{ ...valid[0] }];

  for (let i = 1; i < valid.length; i++) {
    const current = valid[i];
    const last = merged[merged.length - 1];
    // Merge if overlapping or contiguous (current.start <= last.end)
    if (current.start <= last.end) {
      if (current.end > last.end) {
        last.end = current.end;
      }
    } else {
      merged.push({ ...current });
    }
  }

  return merged;
}

/**
 * Expand [start, end) unavailable ranges into individual occupied night dates.
 * `start` is inclusive; `end` is exclusive (checkout day is NOT occupied).
 */
export function expandRangesToDates(
  ranges: UnavailableRange[],
  maxDaysPerRange = 730,
): string[] {
  const dates = new Set<string>();

  for (const range of ranges) {
    const span = Math.min(diffDaysIso(range.start, range.end), maxDaysPerRange);
    for (let offset = 0; offset < span; offset++) {
      dates.add(addDaysIso(range.start, offset));
    }
  }

  return Array.from(dates).sort();
}

/**
 * Parse a raw .ics string and extract only merged unavailable [start, end)
 * date ranges. Cancelled events are ignored. Events ending strictly before
 * `minEndIso` (if provided) are omitted.
 */
export function parseAirbnbIcal(
  icsContent: string,
  options?: { minEndIso?: string },
): UnavailableRange[] {
  if (!icsContent.includes("BEGIN:VCALENDAR")) {
    throw new Error("Invalid iCal payload: missing BEGIN:VCALENDAR");
  }

  const lines = unfoldIcalLines(icsContent);
  const rawRanges: UnavailableRange[] = [];

  let inEvent = false;
  let dtStart: string | null = null;
  let dtEnd: string | null = null;
  let isCancelled = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed === "BEGIN:VEVENT") {
      inEvent = true;
      dtStart = null;
      dtEnd = null;
      isCancelled = false;
      continue;
    }

    if (trimmed === "END:VEVENT") {
      if (inEvent && !isCancelled && dtStart) {
        const effectiveEnd =
          dtEnd && dtEnd > dtStart ? dtEnd : addDaysIso(dtStart, 1);

        if (!options?.minEndIso || effectiveEnd > options.minEndIso) {
          rawRanges.push({ start: dtStart, end: effectiveEnd });
        }
      }
      inEvent = false;
      dtStart = null;
      dtEnd = null;
      isCancelled = false;
      continue;
    }

    if (!inEvent) continue;

    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;

    const propPart = trimmed.slice(0, colonIdx).toUpperCase();
    const valuePart = trimmed.slice(colonIdx + 1).trim();
    const propName = propPart.split(";")[0];

    if (propName === "DTSTART") {
      dtStart = parseIcalDateValue(valuePart);
    } else if (propName === "DTEND") {
      dtEnd = parseIcalDateValue(valuePart);
    } else if (propName === "STATUS" && valuePart.toUpperCase() === "CANCELLED") {
      isCancelled = true;
    }
  }

  return mergeUnavailableRanges(rawRanges);
}
