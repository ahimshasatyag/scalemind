import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '@/i18n';

export function PricingInquiryModal({ plan, mode, onClose }) {
  const { pick, localize } = useLanguage();
  const closeBtnRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!plan || typeof document === 'undefined') return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, plan]);

  if (!plan || typeof document === 'undefined') return null;

  const planName = localize(plan.name);
  const planDescription = localize(plan.description);
  const modeLabel = localize(mode.label);
  const modeUnit = localize(mode.unit);

  const displayPrice =
    mode.id === 'retainer'
      ? plan.retainerPrice ?? plan.retainerPlaceholder
      : plan.projectPrice ?? plan.projectPlaceholder;

  const summaryText = pick(
    `Halo ScaleMind, saya tertarik dengan paket ${planName} (${modeLabel}: ${displayPrice} ${modeUnit}).`,
    `Hello ScaleMind, I am interested in the ${planName} plan (${modeLabel}: ${displayPrice} ${modeUnit}).`
  );

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-primary/75 p-4 backdrop-blur-md sm:p-6"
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
              {pick('Ringkasan Paket', 'Plan Summary')} · {modeLabel}
            </p>
            <h3
              id="pricing-modal-title"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-fg"
            >
              {planName}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={pick('Tutup ringkasan paket', 'Close plan summary')}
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
          {planDescription}
        </p>

        <div className="mt-5 rounded-2xl border border-border bg-bg/80 p-4">
          <p className="text-xs font-medium text-fg-muted">
            {pick('Estimasi', 'Estimate')} ({modeLabel})
          </p>
          <p className="mt-1 font-display text-2xl font-extrabold text-fg">
            {displayPrice}{' '}
            <span className="text-sm font-medium text-fg-muted">{modeUnit}</span>
          </p>
        </div>

        <ul className="mt-5 space-y-2">
          {[...plan.highlights, ...plan.included].map((item, idx) => (
            <li
              key={idx}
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
              <span>{localize(item)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-11 items-center rounded-xl border border-border bg-bg px-4 text-xs font-semibold text-fg transition-colors hover:bg-surface active:scale-95"
          >
            {copied
              ? pick('Ringkasan Disalin', 'Summary Copied')
              : pick('Salin Ringkasan Paket', 'Copy Plan Summary')}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover active:scale-95"
          >
            {pick('Tutup', 'Close')}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
