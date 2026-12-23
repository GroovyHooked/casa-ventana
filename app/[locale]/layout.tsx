import type { Metadata } from 'next';
import Script from 'next/script';
import { instrumentSerif, instrumentSans } from '@/lib/fonts';
import { LanguageProvider } from '@/lib/i18n';
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_CONFIG,
  LOCALES,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site-config';
import { TRANSLATIONS } from '@/lib/translations';
import '../globals.css';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;

  if (!isValidLocale(rawLocale)) {
    return {
      metadataBase: new URL(SITE_URL),
      title: `404 | ${SITE_NAME}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const locale = rawLocale;
  const config = LOCALE_CONFIG[locale];
  const t = TRANSLATIONS[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: config.path,
      languages: {
        'en-US': '/en',
        en: '/en',
        fr: '/fr',
        'x-default': '/en',
      },
    },
    openGraph: {
      type: 'website',
      url: config.path,
      siteName: SITE_NAME,
      title: t.meta.title,
      description: t.meta.description,
      locale: config.ogLocale,
      alternateLocale: [config.alternateOgLocale],
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: t.meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [
        {
          url: OG_IMAGE_PATH,
          alt: t.meta.ogImageAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: rawLocale } = await params;
  const locale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const { htmlLang } = LOCALE_CONFIG[locale];
  const translations = TRANSLATIONS[locale];
  const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? '';
  const gaMeasurementId = /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : '';

  return (
    <html
      lang={htmlLang}
      className={`scroll-smooth ${instrumentSerif.variable} ${instrumentSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F7F6F2] text-[#141414] font-sans antialiased selection:bg-[#E2B44F] selection:text-[#261A00]"
      >
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}', { anonymize_ip: true });`}
            </Script>
          </>
        )}
        <LanguageProvider initialLocale={locale} translations={translations}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
