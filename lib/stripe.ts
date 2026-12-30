import crypto from "node:crypto";

const STRIPE_API_BASE = "https://api.stripe.com/v1";
const STRIPE_API_VERSION = "2024-12-18.acacia";
const STRIPE_TIMEOUT_MS = 15_000;
const WEBHOOK_TOLERANCE_SECONDS = 300; // 5 minutes

export interface StripeCheckoutSession {
  id: string;
  url: string | null;
  status: "open" | "complete" | "expired" | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  amount_total: number | null;
  currency: string | null;
  customer_email: string | null;
  client_reference_id: string | null;
  payment_intent: string | { id: string; status?: string } | null;
  payment_method_types?: string[];
  metadata?: Record<string, string>;
}

export interface StripePaymentIntent {
  id: string;
  status:
    | "requires_payment_method"
    | "requires_confirmation"
    | "requires_action"
    | "processing"
    | "requires_capture"
    | "canceled"
    | "succeeded";
  amount: number;
  amount_received: number;
  currency: string;
  metadata?: Record<string, string>;
}

export interface StripeWebhookEvent {
  id: string;
  type: string;
  livemode: boolean;
  created: number;
  data: {
    object: StripeCheckoutSession & Record<string, unknown>;
  };
}

export class StripeApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "StripeApiError";
    this.status = status;
    this.code = code;
  }
}

function getStripeSecretKey(): string {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) {
    throw new StripeApiError("STRIPE_SECRET_KEY is not configured.", 500);
  }
  return key;
}

/**
 * Encodes nested objects/arrays into Stripe's application/x-www-form-urlencoded format.
 */
function encodeStripeParams(
  params: Record<string, unknown>,
  prefix = "",
  out: [string, string][] = [],
): [string, string][] {
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    const fullKey = prefix ? `${prefix}[${key}]` : key;

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item === undefined || item === null) return;
        const itemKey = `${fullKey}[${index}]`;
        if (typeof item === "object") {
          encodeStripeParams(item as Record<string, unknown>, itemKey, out);
        } else {
          out.push([itemKey, String(item)]);
        }
      });
    } else if (typeof value === "object") {
      encodeStripeParams(value as Record<string, unknown>, fullKey, out);
    } else {
      out.push([fullKey, String(value)]);
    }
  }
  return out;
}

async function stripeRequest<T>(
  method: "GET" | "POST",
  path: string,
  options?: {
    body?: Record<string, unknown>;
    query?: Record<string, string | number | undefined>;
    idempotencyKey?: string;
  },
): Promise<T> {
  const secretKey = getStripeSecretKey();
  const url = new URL(`${STRIPE_API_BASE}${path}`);

  if (options?.query) {
    for (const [k, v] of Object.entries(options.query)) {
      if (v !== undefined) {
        url.searchParams.set(k, String(v));
      }
    }
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${secretKey}`,
    "Stripe-Version": STRIPE_API_VERSION,
  };

  let bodyStr: string | undefined;
  if (method === "POST" && options?.body) {
    const pairs = encodeStripeParams(options.body);
    bodyStr = new URLSearchParams(pairs).toString();
    headers["Content-Type"] = "application/x-www-form-urlencoded";
  }

  if (options?.idempotencyKey) {
    headers["Idempotency-Key"] = options.idempotencyKey;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), STRIPE_TIMEOUT_MS);

  try {
    const res = await fetch(url.toString(), {
      method,
      headers,
      body: bodyStr,
      cache: "no-store",
      signal: controller.signal,
    });

    const json = (await res.json().catch(() => null)) as
      | (T & { error?: { message?: string; code?: string } })
      | null;

    if (!res.ok) {
      throw new StripeApiError(
        json?.error?.message || `Stripe API error (${res.status})`,
        res.status,
        json?.error?.code,
      );
    }

    if (!json) {
      throw new StripeApiError("Empty response from Stripe API.", 502);
    }

    return json;
  } finally {
    clearTimeout(timeout);
  }
}

export interface CreateBookingCheckoutInput {
  bookingRef: string;
  stage: "deposit" | "balance" | "full";
  amountCents: number;
  productName: string;
  productDescription: string;
  customerEmail: string;
  locale: "fr" | "en";
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
}

/**
 * Creates a Stripe Checkout Session in USD using Dynamic Payment Methods
 * (so Cards, Apple Pay, Google Pay, Link, and US Bank Account / ACH Direct Debit
 * are automatically managed from the Stripe US Dashboard without code changes).
 */
export async function createStripeCheckoutSession(
  input: CreateBookingCheckoutInput,
): Promise<StripeCheckoutSession> {
  const clientRef = `${input.bookingRef}:${input.stage}`;

  return stripeRequest<StripeCheckoutSession>("POST", "/checkout/sessions", {
    body: {
      mode: "payment",
      currency: "usd",
      customer_email: input.customerEmail,
      client_reference_id: clientRef,
      locale: input.locale,
      submit_type: "pay",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: input.amountCents,
            product_data: {
              name: input.productName,
              description: input.productDescription,
            },
          },
        },
      ],
      payment_intent_data: {
        description: `${input.productName} · ${input.bookingRef}`,
        metadata: input.metadata,
      },
      metadata: input.metadata,
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
    },
  });
}

export async function retrieveStripeCheckoutSession(
  sessionId: string,
): Promise<StripeCheckoutSession> {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    throw new StripeApiError("Invalid Checkout Session ID.", 400);
  }
  return stripeRequest<StripeCheckoutSession>(
    "GET",
    `/checkout/sessions/${encodeURIComponent(sessionId)}`,
    {
      query: { "expand[0]": "payment_intent" },
    },
  );
}

export type BookingStageStripeStatus =
  | { state: "unpaid" }
  | { state: "processing"; paymentIntentId: string; amountCents: number }
  | { state: "paid"; paymentIntentId: string; amountCents: number };

/**
 * Checks Stripe in real time (without needing a database) whether a given
 * booking reference + stage has already succeeded or is processing (e.g. ACH).
 */
export async function getBookingStageStripeStatus(
  bookingRef: string,
  stage: string,
): Promise<BookingStageStripeStatus> {
  if (!process.env.STRIPE_SECRET_KEY?.trim()) {
    return { state: "unpaid" };
  }

  // Sanitize before building Stripe search query
  if (
    !/^[A-Z0-9-]{3,32}$/.test(bookingRef) ||
    !/^(deposit|balance|full)$/.test(stage)
  ) {
    return { state: "unpaid" };
  }

  try {
    const query = `metadata['booking_ref']:'${bookingRef}' AND metadata['stage']:'${stage}'`;
    const result = await stripeRequest<{ data: StripePaymentIntent[] }>(
      "GET",
      "/payment_intents/search",
      {
        query: { query, limit: 10 },
      },
    );

    const succeeded = result.data.find((pi) => pi.status === "succeeded");
    if (succeeded) {
      return {
        state: "paid",
        paymentIntentId: succeeded.id,
        amountCents: succeeded.amount_received || succeeded.amount,
      };
    }

    const processing = result.data.find((pi) => pi.status === "processing");
    if (processing) {
      return {
        state: "processing",
        paymentIntentId: processing.id,
        amountCents: processing.amount,
      };
    }

    return { state: "unpaid" };
  } catch (err) {
    console.error("[lib/stripe] Failed to query PaymentIntent status:", err);
    return { state: "unpaid" };
  }
}

/**
 * Verifies a Stripe Webhook `Stripe-Signature` header (v1 HMAC-SHA256) with
 * constant-time comparison and replay-attack timestamp validation.
 */
export function verifyStripeWebhookEvent(
  rawBody: string,
  signatureHeader: string | null,
  webhookSecret: string,
): StripeWebhookEvent {
  if (!signatureHeader) {
    throw new StripeApiError("Missing Stripe-Signature header.", 400);
  }

  const parts = signatureHeader.split(",").map((part) => part.trim());
  let timestamp: number | null = null;
  const signatures: string[] = [];

  for (const part of parts) {
    const eqIdx = part.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = part.slice(0, eqIdx);
    const val = part.slice(eqIdx + 1);
    if (key === "t") {
      const parsed = Number(val);
      if (Number.isFinite(parsed)) timestamp = parsed;
    } else if (key === "v1" && /^[a-f0-9]{64}$/i.test(val)) {
      signatures.push(val.toLowerCase());
    }
  }

  if (timestamp === null || signatures.length === 0) {
    throw new StripeApiError("Malformed Stripe-Signature header.", 400);
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - timestamp) > WEBHOOK_TOLERANCE_SECONDS) {
    throw new StripeApiError("Stripe webhook timestamp outside tolerance.", 400);
  }

  const signedPayload = `${timestamp}.${rawBody}`;
  const expectedHex = crypto
    .createHmac("sha256", webhookSecret)
    .update(signedPayload, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expectedHex, "hex");
  const matched = signatures.some((sigHex) => {
    const candidateBuf = Buffer.from(sigHex, "hex");
    return (
      candidateBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(candidateBuf, expectedBuf)
    );
  });

  if (!matched) {
    throw new StripeApiError("Invalid Stripe webhook signature.", 400);
  }

  try {
    return JSON.parse(rawBody) as StripeWebhookEvent;
  } catch {
    throw new StripeApiError("Invalid JSON payload in Stripe webhook.", 400);
  }
}
