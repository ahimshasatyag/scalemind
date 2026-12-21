import { useEffect, useRef } from 'react';
import { useLanguage } from '@/i18n';
import { ServiceIcon } from './ServiceIcon';

export function ServiceDetailModal({ items, activeIndex, onClose, onSelectIndex }) {
  const { pick, localize } = useLanguage();
  const closeBtnRef = useRef(null);
  const service = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!service) return undefined;

    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onSelectIndex, service]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full max-w-xl overflow-hidden rounded-3xl border border-border p-6 text-fg shadow-2xl sm:p-8 ${service.washClass}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-border bg-bg/75 text-fg">
              <ServiceIcon variant={service.iconVariant} className="size-7" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-fg-muted">
                {service.indexLabel}
              </p>
              <h3
                id="service-modal-title"
                className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-fg"
              >
                {localize(service.title)}
              </h3>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={pick('Tutup rincian layanan', 'Close service details')}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-bg/80 text-fg transition-colors hover:bg-surface-elevated active:scale-95"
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

        <p className="mt-5 text-sm leading-relaxed text-fg-muted sm:text-base">
          {localize(service.description)}
        </p>

        <div className="mt-6 rounded-2xl border border-border bg-bg/75 p-5">
          <p className="text-xs font-semibold tracking-wide text-accent-text uppercase">
            {pick('Cakupan Pekerjaan', 'Scope of Work')}
          </p>
          <ul className="mt-3 space-y-2.5">
            {service.deliverables.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-fg"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block size-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{localize(point)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onSelectIndex((activeIndex - 1 + items.length) % items.length)
              }
              className="inline-flex min-h-11 items-center rounded-xl border border-border bg-bg/80 px-4 text-xs font-semibold text-fg transition-colors hover:bg-surface-elevated active:scale-95"
            >
              {pick('Sebelumnya', 'Previous')}
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              className="inline-flex min-h-11 items-center rounded-xl border border-border bg-bg/80 px-4 text-xs font-semibold text-fg transition-colors hover:bg-surface-elevated active:scale-95"
            >
              {pick('Berikutnya', 'Next')}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover active:scale-95"
          >
            {pick('Selesai', 'Done')}
          </button>
        </div>
      </div>
    </div>
  );
}
