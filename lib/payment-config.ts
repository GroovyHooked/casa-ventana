import { addDaysIso } from "./ical";
import { getTodayUtcIso } from "./availability";
import type { Locale } from "./translations";

export const DEPOSIT_PERCENT = 50;
export const BALANCE_DUE_DAYS_BEFORE_ARRIVAL = 30;
export const DEFAULT_PAYMENT_LINK_VALIDITY_DAYS = 7;
export const CANCELLATION_FULL_REFUND_DAYS = 30;

export type PaymentStage = "deposit" | "balance" | "full";
export type PreferredPaymentMethod = "stripe" | "wise";

export const PAYMENT_PATHS: Record<Locale, string> = {
  fr: "/fr/paiement",
  en: "/en/payment",
};

export const ADMIN_BOOKING_PATH = "/admin/booking";

export interface PaymentBreakdown {
  totalCents: number;
  depositCents: number;
  balanceCents: number;
  balanceDueDate: string;
  isWithinBalanceWindow: boolean;
}

export interface WiseUsdDetails {
  accountHolder: string;
  bankName: string;
  routingNumber: string;
  accountNumber: string;
  accountType: string;
  swiftBic?: string;
  bankAddress?: string;
}

export interface WiseEurDetails {
  accountHolder: string;
  bankName: string;
  iban: string;
  bic?: string;
}

export interface WisePublicConfig {
  paymentLinkUrl?: string;
  usd?: WiseUsdDetails;
  eur?: WiseEurDetails;
  configured: boolean;
}

/**
 * Computes exact cent amounts for 50% deposit + 50% balance so deposit + balance === total
 * even on odd amounts, plus the 30-day pre-arrival balance due date.
 */
export function computePaymentBreakdown(
  totalUsd: number,
  arrivalIso: string,
): PaymentBreakdown {
  const totalCents = Math.max(0, Math.round(totalUsd * 100));
  const depositCents = Math.round((totalCents * DEPOSIT_PERCENT) / 100);
  const balanceCents = totalCents - depositCents;
  const balanceDueDate = addDaysIso(
    arrivalIso,
    -BALANCE_DUE_DAYS_BEFORE_ARRIVAL,
  );
  const isWithinBalanceWindow = balanceDueDate <= getTodayUtcIso();

  return {
    totalCents,
    depositCents,
    balanceCents,
    balanceDueDate,
    isWithinBalanceWindow,
  };
}

/**
 * Formats an integer USD cent value cleanly for French or English display.
 * Omits ".00" when whole dollars, shows 2 decimals otherwise.
 */
export function formatUsdFromCents(
  amountCents: number,
  locale: Locale,
  options?: { includeCode?: boolean },
): string {
  const dollars = amountCents / 100;
  const hasCents = amountCents % 100 !== 0;
  const formatted = dollars.toLocaleString(locale === "fr" ? "fr-FR" : "en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  });
  const base = locale === "fr" ? `${formatted} $` : `$${formatted}`;
  return options?.includeCode ? `${base} USD` : base;
}

/**
 * Reads configured Wise / bank transfer coordinates from server environment variables.
 * Only exposed on verified signed payment pages (never on public crawlable pages).
 */
export function getWisePublicConfig(): WisePublicConfig {
  const paymentLinkRaw = process.env.WISE_PAYMENT_LINK_URL?.trim();
  let paymentLinkUrl: string | undefined;
  if (paymentLinkRaw) {
    try {
      const parsed = new URL(paymentLinkRaw);
      if (parsed.protocol === "https:") {
        paymentLinkUrl = parsed.toString();
      }
    } catch {
      paymentLinkUrl = undefined;
    }
  }

  const usdHolder = process.env.WISE_USD_ACCOUNT_HOLDER?.trim();
  const usdRouting = process.env.WISE_USD_ROUTING_NUMBER?.trim();
  const usdAccount = process.env.WISE_USD_ACCOUNT_NUMBER?.trim();
  const usdBankName =
    process.env.WISE_USD_BANK_NAME?.trim() || "Wise US Inc. / Community Federal Savings Bank";
  const usdAccountType = process.env.WISE_USD_ACCOUNT_TYPE?.trim() || "Checking";
  const usdSwift = process.env.WISE_USD_SWIFT_BIC?.trim() || undefined;
  const usdAddress = process.env.WISE_USD_BANK_ADDRESS?.trim() || undefined;

  const usd: WiseUsdDetails | undefined =
    usdHolder && usdRouting && usdAccount
      ? {
          accountHolder: usdHolder,
          bankName: usdBankName,
          routingNumber: usdRouting,
          accountNumber: usdAccount,
          accountType: usdAccountType,
          swiftBic: usdSwift,
          bankAddress: usdAddress,
        }
      : undefined;

  const eurHolder =
    process.env.WISE_EUR_ACCOUNT_HOLDER?.trim() || usdHolder || undefined;
  const eurIban = process.env.WISE_EUR_IBAN?.trim();
  const eurBic = process.env.WISE_EUR_BIC?.trim() || undefined;
  const eurBankName = process.env.WISE_EUR_BANK_NAME?.trim() || "Wise Europe SA";

  const eur: WiseEurDetails | undefined =
    eurHolder && eurIban
      ? {
          accountHolder: eurHolder,
          bankName: eurBankName,
          iban: eurIban,
          bic: eurBic,
        }
      : undefined;

  return {
    paymentLinkUrl,
    usd,
    eur,
    configured: Boolean(paymentLinkUrl || usd || eur),
  };
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function getPaymentStageLabel(
  stage: PaymentStage,
  locale: Locale,
): string {
  if (locale === "fr") {
    switch (stage) {
      case "deposit":
        return `Acompte (${DEPOSIT_PERCENT} %)`;
      case "balance":
        return `Solde final (${100 - DEPOSIT_PERCENT} %)`;
      case "full":
        return "Règlement intégral (100 %)";
    }
  }

  switch (stage) {
    case "deposit":
      return `Deposit (${DEPOSIT_PERCENT}%)`;
    case "balance":
      return `Final Balance (${100 - DEPOSIT_PERCENT}%)`;
    case "full":
      return "Full Stay Payment (100%)";
  }
}
