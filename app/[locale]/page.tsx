import { notFound } from 'next/navigation';
import CasaVentanaApp from '@/components/CasaVentanaApp';
import StructuredData from '@/components/StructuredData';
import { isValidLocale } from '@/lib/site-config';

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <>
      <StructuredData locale={locale} />
      <CasaVentanaApp />
    </>
  );
}
