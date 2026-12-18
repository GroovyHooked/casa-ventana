import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import GuidePageView from '@/components/GuidePageView';
import { buildGuideMetadata } from '@/lib/guides-data';
import { GUIDE_PATHS, isValidLocale } from '@/lib/site-config';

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
  return buildGuideMetadata('fr', 'access');
}

export default async function AccessGuideFrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === 'en') redirect(GUIDE_PATHS.en.access);

  return <GuidePageView locale="fr" guideKey="access" />;
}
