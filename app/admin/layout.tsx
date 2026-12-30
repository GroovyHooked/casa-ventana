import type { Metadata } from 'next';
import { instrumentSerif, instrumentSans } from '@/lib/fonts';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Validation des réservations | ${SITE_NAME}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`scroll-smooth ${instrumentSerif.variable} ${instrumentSans.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F7F6F2] text-[#141414] font-sans antialiased selection:bg-[#E2B44F] selection:text-[#261A00]"
      >
        {children}
      </body>
    </html>
  );
}
