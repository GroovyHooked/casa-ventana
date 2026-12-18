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
  return buildLegalMetadata('en', 'privacy');
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === 'fr') redirect(LEGAL_PATHS.fr.privacy);

  return <LegalPageView locale="en" kind="privacy" />;
}
