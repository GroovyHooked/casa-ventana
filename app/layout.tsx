import type {Metadata} from 'next';
import {Instrument_Serif, Instrument_Sans} from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Finca Ventanas — Villa privée à Matapalo, Puntarenas',
  description:
    "Nichée entre l'océan Pacifique et la forêt tropicale de Puntarenas, Finca Ventanas est un refuge lumineux pour 6 voyageurs avec piscine à débordement.",
  openGraph: {
    title: 'Finca Ventanas — Villa privée à Matapalo, Puntarenas',
    description:
      "Villa privée d'exception au Costa Rica pour 6 voyageurs, 3 chambres et piscine à débordement face au Pacifique.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finca Ventanas — Villa privée à Matapalo, Puntarenas',
    description:
      "Villa privée d'exception au Costa Rica pour 6 voyageurs, 3 chambres et piscine à débordement face au Pacifique.",
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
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
