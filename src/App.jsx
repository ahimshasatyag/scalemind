import { Toaster } from '@/components/ui';
import { LanguageProvider } from '@/i18n';
import { HomePage } from '@/pages/home';

export default function App() {
  return (
    <LanguageProvider>
      <Toaster progressBar>
        <HomePage />
      </Toaster>
    </LanguageProvider>
  );
}
