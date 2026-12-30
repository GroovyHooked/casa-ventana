import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import PaymentPageServer from '@/components/PaymentPageServer';
import { isValidLocale, SITE_NAME } from '@/lib/site-config';
import { PAYMENT_PATHS } from '@/lib/payment-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Paiement sécurisé | ${SITE_NAME}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default async function FrenchPaymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; token: string }>;
  searchParams: Promise<{ status?: string; session_id?: string }>;
}) {
  const { locale, token } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === 'en') {
    redirect(`${PAYMENT_PATHS.en}/${encodeURIComponent(token)}`);
  }

  const sp = await searchParams;
  return (
    <PaymentPageServer
      locale="fr"
      token={token}
      statusParam={sp.status}
      sessionIdParam={sp.session_id}
    />
  );
}
