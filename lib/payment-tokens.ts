import crypto from "node:crypto";
import type { Locale } from "./translations";
import type { PaymentStage, PreferredPaymentMethod } from "./payment-config";

const TOKEN_VERSION = 1;
const MIN_SECRET_LENGTH = 16;

export interface InquiryTokenPayload {
  v: typeof TOKEN_VERSION;
  purpose: "inquiry";
  ref: string;
  arrival: string;
  departure: string;
  nights: number;
  guests: string;
  name: string;
  email: string;
  locale: Locale;
  totalCents: number;
  depositCents: number;
  balanceCents: number;
  balanceDueDate: string;
  preferredMethod: PreferredPaymentMethod;
  options: string[];
  notes: string;
  iat: number;
  exp: number;
}

export interface PaymentTokenPayload {
  v: typeof TOKEN_VERSION;
  purpose: "payment";
  ref: string;
  stage: PaymentStage;
  arrival: string;
  departure: string;
  nights: number;
  guests: string;
  name: string;
  email: string;
  locale: Locale;
  totalCents: number;
  amountCents: number;
  remainingCents: number;
  balanceDueDate: string;
  note: string;
  iat: number;
  exp: number;
}

export interface AdminSessionTokenPayload {
  v: typeof TOKEN_VERSION;
  purpose: "admin_session";
  iat: number;
  exp: number;
}

type AnyTokenPayload =
  | InquiryTokenPayload
  | PaymentTokenPayload
  | AdminSessionTokenPayload;

export type TokenVerifyResult<T extends AnyTokenPayload> =
  | { ok: true; payload: T }
  | { ok: false; reason: "not_configured" | "malformed" | "invalid_signature" | "expired" | "wrong_purpose" };

function getSigningSecret(): string | null {
  const secret = process.env.BOOKING_SIGNING_SECRET?.trim();
  if (!secret || secret.length < MIN_SECRET_LENGTH) {
    return null;
  }
  return secret;
}

export function isSigningConfigured(): boolean {
  return getSigningSecret() !== null;
}

export function isAdminAuthConfigured(): boolean {
  const pwd = process.env.BOOKING_ADMIN_PASSWORD?.trim();
  return Boolean(pwd && pwd.length >= 8 && isSigningConfigured());
}

/**
 * Constant-time string comparison using SHA-256 digests so lengths never leak.
 */
export function safeCompareStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash("sha256").update(a, "utf8").digest();
  const digestB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.BOOKING_ADMIN_PASSWORD?.trim();
  if (!expected || expected.length < 8 || !candidate) return false;
  return safeCompareStrings(candidate, expected);
}

function signPayload(payload: AnyTokenPayload): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error(
      "BOOKING_SIGNING_SECRET is missing or shorter than 16 characters.",
    );
  }
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const sig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

function verifyToken<T extends AnyTokenPayload>(
  token: string,
  expectedPurpose: T["purpose"],
): TokenVerifyResult<T> {
  const secret = getSigningSecret();
  if (!secret) {
    return { ok: false, reason: "not_configured" };
  }

  const trimmed = token.trim();
  const dotIdx = trimmed.indexOf(".");
  if (dotIdx <= 0 || dotIdx === trimmed.length - 1) {
    return { ok: false, reason: "malformed" };
  }

  const encoded = trimmed.slice(0, dotIdx);
  const providedSig = trimmed.slice(dotIdx + 1);
  if (!/^[A-Za-z0-9_-]+$/.test(encoded) || !/^[A-Za-z0-9_-]+$/.test(providedSig)) {
    return { ok: false, reason: "malformed" };
  }

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");

  if (!safeCompareStrings(providedSig, expectedSig)) {
    return { ok: false, reason: "invalid_signature" };
  }

  let parsed: unknown;
  try {
    const json = Buffer.from(encoded, "base64url").toString("utf8");
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, reason: "malformed" };
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    (parsed as { v?: unknown }).v !== TOKEN_VERSION
  ) {
    return { ok: false, reason: "malformed" };
  }

  const record = parsed as Partial<AnyTokenPayload>;
  if (record.purpose !== expectedPurpose) {
    return { ok: false, reason: "wrong_purpose" };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (typeof record.exp !== "number" || record.exp <= nowSec) {
    return { ok: false, reason: "expired" };
  }

  return { ok: true, payload: record as T };
}

export function createInquiryToken(
  data: Omit<InquiryTokenPayload, "v" | "purpose" | "iat" | "exp">,
  ttlDays = 45,
): string {
  const nowSec = Math.floor(Date.now() / 1000);
  return signPayload({
    v: TOKEN_VERSION,
    purpose: "inquiry",
    ...data,
    iat: nowSec,
    exp: nowSec + ttlDays * 86_400,
  });
}

export function verifyInquiryToken(
  token: string,
): TokenVerifyResult<InquiryTokenPayload> {
  return verifyToken<InquiryTokenPayload>(token, "inquiry");
}

export function createPaymentToken(
  data: Omit<PaymentTokenPayload, "v" | "purpose" | "iat" | "exp">,
  ttlDays = 7,
): string {
  const nowSec = Math.floor(Date.now() / 1000);
  return signPayload({
    v: TOKEN_VERSION,
    purpose: "payment",
    ...data,
    iat: nowSec,
    exp: nowSec + Math.max(1, Math.min(90, ttlDays)) * 86_400,
  });
}

export function verifyPaymentToken(
  token: string,
): TokenVerifyResult<PaymentTokenPayload> {
  return verifyToken<PaymentTokenPayload>(token, "payment");
}

export const ADMIN_SESSION_COOKIE_NAME = "fv_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

export function createAdminSessionToken(): string {
  const nowSec = Math.floor(Date.now() / 1000);
  return signPayload({
    v: TOKEN_VERSION,
    purpose: "admin_session",
    iat: nowSec,
    exp: nowSec + ADMIN_SESSION_TTL_SECONDS,
  });
}

export function verifyAdminSessionToken(
  token: string | undefined,
): boolean {
  if (!token) return false;
  return verifyToken<AdminSessionTokenPayload>(token, "admin_session").ok;
}
