import type { Metadata } from 'next';
import { instrumentSerif, instrumentSans } from '@/lib/fonts';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Private Villa in Cabo Matapalo, Costa Rica`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function RootRedirectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-US"
      className={`scroll-smooth ${instrumentSerif.variable} ${instrumentSans.variable}`}
    >
      <body className="min-h-screen bg-[#F7F6F2] text-[#141414] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
