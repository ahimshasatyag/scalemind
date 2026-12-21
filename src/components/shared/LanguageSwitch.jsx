import { useId } from 'react';
import { useLanguage } from '@/i18n';

function IndonesiaFlag({ className = 'size-4' }) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 rounded-full ${className}`}
      aria-hidden="true"
    >
      <clipPath id={clipId}>
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="12" y="0" fill="#CE1126" />
        <rect width="24" height="12" y="12" fill="#FFFFFF" />
      </g>
      <circle
        cx="12"
        cy="12"
        r="11.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.18"
      />
    </svg>
  );
}

function EnglishFlag({ className = 'size-4' }) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 rounded-full ${className}`}
      aria-hidden="true"
    >
      <clipPath id={clipId}>
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="24" fill="#012169" />
        <path
          d="M0 0L24 24M24 0L0 24"
          stroke="#FFFFFF"
          strokeWidth="4.5"
        />
        <path
          d="M0 0L24 24M24 0L0 24"
          stroke="#C8102E"
          strokeWidth="2.2"
        />
        <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6.5" />
        <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.6" />
      </g>
      <circle
        cx="12"
        cy="12"
        r="11.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.18"
      />
    </svg>
  );
}

export function LanguageSwitch({ className = '' }) {
  const { isEn, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEn}
      aria-label={
        isEn
          ? 'Active language English, switch to Indonesian'
          : 'Bahasa aktif Indonesia, beralih ke English'
      }
      onClick={toggleLang}
      className={`liquid-glass relative inline-flex min-h-11 items-center rounded-xl border p-1 transition-colors hover:border-secondary/50 active:scale-[0.98] ${className}`}
    >
      <span className="relative grid grid-cols-2 items-center">
        {/* Sliding active switch thumb */}
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${isEn ? '100%' : '0%'}, 0, 0)`,
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-lg bg-accent shadow-[0_4px_14px_rgba(4,33,207,0.34)] transition-transform duration-300 ease-out motion-reduce:transition-none"
        />

        <span
          className={`relative z-10 inline-flex h-8.5 items-center justify-center gap-1.5 px-2.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
            !isEn ? 'text-accent-fg' : 'text-fg-muted'
          }`}
        >
          <IndonesiaFlag className="size-4" />
          <span>ID</span>
        </span>

        <span
          className={`relative z-10 inline-flex h-8.5 items-center justify-center gap-1.5 px-2.5 text-xs font-bold tracking-wide transition-colors duration-200 ${
            isEn ? 'text-accent-fg' : 'text-fg-muted'
          }`}
        >
          <EnglishFlag className="size-4" />
          <span>EN</span>
        </span>
      </span>
    </button>
  );
}
