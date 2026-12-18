'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { TRANSLATIONS, type Locale, type Translations } from './translations';

interface LanguageContextValue {
  locale: Locale;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  return (
    <LanguageContext.Provider
      value={{
        locale: initialLocale,
        t: TRANSLATIONS[initialLocale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
