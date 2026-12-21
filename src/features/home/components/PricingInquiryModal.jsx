import { useEffect, useRef, useState } from 'react';

export function PricingInquiryModal({ plan, mode, onClose }) {
  const closeBtnRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!plan) return undefined;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, plan]);

  if (!plan) return null;

  const displayPrice =
    mode.id === 'retainer'
      ? plan.retainerPrice ?? plan.retainerPlaceholder
      : plan.projectPrice ?? plan.projectPlaceholder;

  const summaryText = `Halo ScaleMind, saya tertarik dengan paket ${plan.name} (${mode.label}: ${displayPrice} ${mode.unit}).`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-surface-elevated p-6 text-fg shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
              Ringkasan Paket · {mode.label}
            </p>
            <h3
              id="pricing-modal-title"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-fg"
            >
              {plan.name}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan paket"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-bg text-fg transition-colors hover:bg-surface active:scale-95"
          >
            <svg
              viewBox="0 0 20 20"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-fg-muted">
          {plan.description}
        </p>

        <div className="mt-5 rounded-2xl border border-border bg-bg/80 p-4">
          <p className="text-xs font-medium text-fg-muted">
            Estimasi ({mode.label})
          </p>
          <p className="mt-1 font-display text-2xl font-extrabold text-fg">
            {displayPrice}{' '}
            <span className="text-sm font-medium text-fg-muted">{mode.unit}</span>
          </p>
        </div>

        <ul className="mt-5 space-y-2">
          {[...plan.highlights, ...plan.included].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-fg-muted"
            >
              <svg
                viewBox="0 0 18 18"
                className="mt-0.5 size-4 shrink-0 text-accent-text"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="9" cy="9" r="7" />
                <path d="M6.2 9.2l1.8 1.8 3.8-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-11 items-center rounded-xl border border-border bg-bg px-4 text-xs font-semibold text-fg transition-colors hover:bg-surface active:scale-95"
          >
            {copied ? 'Ringkasan Disalin' : 'Salin Ringkasan Paket'}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover active:scale-95"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
