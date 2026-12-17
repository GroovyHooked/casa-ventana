import CasaVentanaApp from '@/components/CasaVentanaApp';
import { LanguageProvider } from '@/lib/i18n';

export default function HomePage() {
  return (
    <LanguageProvider>
      <CasaVentanaApp />
    </LanguageProvider>
  );
}
