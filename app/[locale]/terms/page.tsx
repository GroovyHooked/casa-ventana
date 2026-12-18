import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import LegalPageView from '@/components/LegalPageView';
import { buildLegalMetadata } from '@/lib/legal-metadata';
import { isValidLocale, LEGAL_PATHS } from '@/lib/site-config';

export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en') return { robots: { index: false, follow: false } };
  return buildLegalMetadata('en', 'terms');
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === 'fr') redirect(LEGAL_PATHS.fr.terms);

  return <LegalPageView locale="en" kind="terms" />;
}
