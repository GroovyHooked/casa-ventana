import { notFound } from 'next/navigation';
import CasaVentanaApp from '@/components/CasaVentanaApp';
import StructuredData from '@/components/StructuredData';
import { isValidLocale } from '@/lib/site-config';
import { getVillaPageData } from '@/lib/villa-data';

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const data = getVillaPageData(locale);

  return (
    <>
      <StructuredData locale={locale} />
      <CasaVentanaApp data={data} />
    </>
  );
}
