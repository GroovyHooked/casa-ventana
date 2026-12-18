import Link from 'next/link';
import { SITE_NAME } from '@/lib/site-config';

export default function LocaleNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20 bg-[#F7F6F2] text-[#141414]">
      <div className="max-w-lg w-full rounded-[28px] bg-white border border-[#D9D7D0]/60 p-8 sm:p-10 text-center shadow-sm flex flex-col items-center gap-5">
        <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#795900]">
          {SITE_NAME} · 404
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-[#141414] text-balance">
          Page not found / Page introuvable
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#555553] text-pretty">
          The page you are looking for does not exist. Explore Finca Ventanas in
          English or French.
          <br />
          La page demandée n’existe pas. Découvrez Finca Ventanas en français ou
          en anglais.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/en"
            hrefLang="en-US"
            className="inline-flex items-center justify-center rounded-full bg-[#141414] text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            English (US)
          </Link>
          <Link
            href="/fr"
            hrefLang="fr"
            className="inline-flex items-center justify-center rounded-full border border-[#D9D7D0] bg-transparent text-[#141414] px-6 py-3 text-sm font-medium hover:bg-[#F2F1ED] transition-colors whitespace-nowrap"
          >
            Français
          </Link>
        </div>
      </div>
    </main>
  );
}
