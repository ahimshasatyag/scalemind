import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { getTheme, toggleThemeSmooth } from '@/theme/theme';
import { Button } from '@/components/ui';
import { useLanguage } from '@/i18n';

export function ThemeToggle({ className = '', showLabel = true }) {
  const { pick } = useLanguage();
  const [theme, setTheme] = useState(() => getTheme());

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const sync = () => setTheme(getTheme());
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const handleToggle = (event) => {
    toggleThemeSmooth({
      event,
      triggerEl: event.currentTarget,
      onApply: (next) => {
        flushSync(() => {
          setTheme(next);
        });
      },
    });
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggle}
      aria-pressed={theme === 'dark'}
      aria-label={
        theme === 'dark'
          ? pick('Beralih ke mode terang', 'Switch to light mode')
          : pick('Beralih ke mode gelap', 'Switch to dark mode')
      }
      className={className}
    >
      <span className="relative size-4 shrink-0" aria-hidden="true">
        <svg
          viewBox="0 0 18 18"
          className={`absolute inset-0 size-4 transition-all duration-300 ease-out ${
            theme === 'dark'
              ? 'rotate-0 scale-100 opacity-100'
              : 'rotate-90 scale-50 opacity-0'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="9" cy="9" r="3.2" />
          <path
            d="M9 1.8v1.8M9 14.4v1.8M1.8 9h1.8M14.4 9h1.8M3.9 3.9l1.3 1.3M12.8 12.8l1.3 1.3M14.1 3.9l-1.3 1.3M5.2 12.8l-1.3 1.3"
            strokeLinecap="round"
          />
        </svg>
        <svg
          viewBox="0 0 18 18"
          className={`absolute inset-0 size-4 transition-all duration-300 ease-out ${
            theme === 'light'
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-50 opacity-0'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path
            d="M14.6 10.7A6 6 0 0 1 7.3 3.4a6.2 6.2 0 1 0 7.3 7.3z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showLabel ? (
        <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
      ) : null}
    </Button>
  );
}
