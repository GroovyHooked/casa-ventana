import { NextResponse } from "next/server";
import { verifyPaymentToken } from "@/lib/payment-tokens";
import {
  resolveSiteBaseUrl,
  sendWiseTransferNoticeEmails,
} from "@/lib/payment-emails";

export const dynamic = "force-dynamic";

interface WiseNotifyBody {
  token?: string;
  currencyUsed?: string;
  senderName?: string;
  transferNote?: string;
  website?: string; // honeypot
}

export async function POST(request: Request) {
  let body: WiseNotifyBody;
  try {
    body = (await request.json()) as WiseNotifyBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request." },
      { status: 400 },
    );
  }

  // Honeypot anti-spam
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const verified = verifyPaymentToken((body.token ?? "").trim());
  if (!verified.ok) {
    const status = verified.reason === "expired" ? 410 : 400;
    return NextResponse.json(
      { error: "Invalid or expired payment link." },
      { status },
    );
  }

  const currencyUsed: "USD" | "EUR" =
    body.currencyUsed === "EUR" ? "EUR" : "USD";
  const senderName = (body.senderName ?? "").trim().slice(0, 150);
  const transferNote = (body.transferNote ?? "").trim().slice(0, 500);
  const baseUrl = resolveSiteBaseUrl(request);

  const result = await sendWiseTransferNoticeEmails({
    payload: verified.payload,
    currencyUsed,
    senderName,
    transferNote,
    baseUrl,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
