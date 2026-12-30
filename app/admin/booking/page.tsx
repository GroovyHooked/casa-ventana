import { cookies } from 'next/headers';
import AdminBookingConsole, {
  type AdminIntegrationStatus,
} from '@/components/AdminBookingConsole';
import {
  getWisePublicConfig,
  isStripeConfigured,
  type PaymentStage,
} from '@/lib/payment-config';
import {
  ADMIN_SESSION_COOKIE_NAME,
  isAdminAuthConfigured,
  verifyAdminSessionToken,
  verifyInquiryToken,
  type InquiryTokenPayload,
} from '@/lib/payment-tokens';

export const dynamic = 'force-dynamic';

export default async function AdminBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ inquiry?: string; stage?: string }>;
}) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_SESSION_COOKIE_NAME)?.value;
  const authConfigured = isAdminAuthConfigured();
  const authenticated = authConfigured && verifyAdminSessionToken(sessionCookie);

  const sp = await searchParams;
  const wiseConfig = getWisePublicConfig();

  const status: AdminIntegrationStatus = {
    authConfigured,
    stripeConfigured: isStripeConfigured(),
    wiseUsdConfigured: Boolean(wiseConfig.usd),
    wiseEurConfigured: Boolean(wiseConfig.eur),
    wiseLinkConfigured: Boolean(wiseConfig.paymentLinkUrl),
    resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
  };

  let initialInquiry: InquiryTokenPayload | null = null;
  let inquiryInvalid = false;

  // Only decode and expose inquiry PII once authenticated
  if (authenticated && sp.inquiry) {
    const verified = verifyInquiryToken(sp.inquiry);
    if (verified.ok) {
      initialInquiry = verified.payload;
    } else {
      inquiryInvalid = true;
    }
  }

  const initialStage: PaymentStage =
    sp.stage === 'balance' || sp.stage === 'full' ? sp.stage : 'deposit';

  return (
    <AdminBookingConsole
      authenticated={authenticated}
      status={status}
      initialInquiry={initialInquiry}
      initialStage={initialStage}
      inquiryInvalid={inquiryInvalid}
    />
  );
}
