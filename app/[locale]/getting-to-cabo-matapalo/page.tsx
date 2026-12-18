import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import GuidePageView from '@/components/GuidePageView';
import { buildGuideMetadata } from '@/lib/guides-data';
import { GUIDE_PATHS, isValidLocale } from '@/lib/site-config';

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
  return buildGuideMetadata('en', 'access');
}

export default async function AccessGuideEnPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  if (locale === 'fr') redirect(GUIDE_PATHS.fr.access);

  return <GuidePageView locale="en" guideKey="access" />;
}
