import { Toaster } from '@/components/ui';
import { HomePage } from '@/pages/home';

export default function App() {
  return (
    <Toaster progressBar>
      <HomePage />
    </Toaster>
  );
}
