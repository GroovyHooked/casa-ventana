import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import LegalPageView from '@/components/LegalPageView';
import { buildLegalMetadata } from '@/lib/legal-metadata';
import { isValidLocale, LEGAL_PATHS } from '@/lib/site-config';

export function generateStaticParams() {
  return [{ locale: 'fr' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'fr') return { robots: { index: false, follow: false } };
  return buildLegalMetadata('fr', 'privacy');
}

export default async function ConfidentialitePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === 'en') redirect(LEGAL_PATHS.en.privacy);

  return <LegalPageView locale="fr" kind="privacy" />;
}
