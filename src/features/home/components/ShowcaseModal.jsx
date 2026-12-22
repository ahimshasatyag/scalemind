import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '@/i18n';
import { ShowcaseCardArt } from './ShowcaseCardArt';

export function ShowcaseModal({ items, activeIndex, onClose, onSelectIndex }) {
  const { pick, localize } = useLanguage();
  const closeButtonRef = useRef(null);
  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!item || typeof document === 'undefined') return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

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
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, item, items.length, onClose, onSelectIndex]);

  if (!item || typeof document === 'undefined') return null;

  const itemTitle = localize(item.title);
  const itemCategory = localize(item.category);
  const itemDescription = localize(item.description);

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-primary/75 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="liquid-glass relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border bg-surface/95 text-fg shadow-[0_28px_80px_rgba(0,0,0,0.45)] dark:bg-surface/92">
        {/* Compact modal header bar */}
        <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 sm:px-6 sm:pt-5">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-text tabular-nums">
              {item.slot} / {String(items.length).padStart(2, '0')}
            </span>
            <span className="truncate text-xs font-medium text-fg-muted">
              {itemCategory}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={pick('Tutup pratinjau reel', 'Close reel preview')}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg/75 text-fg transition-colors hover:bg-surface-elevated active:scale-95"
          >
            <svg
              viewBox="0 0 20 20"
              className="size-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Scroll-safe content body */}
        <div className="overflow-y-auto px-5 pb-5 sm:px-6 sm:pb-6">
          {/* Framed project screenshot preserving natural aspect ratio */}
          <div className="overflow-hidden rounded-2xl border border-border bg-bg/80 dark:bg-primary/90">
            {item.imageSrc ? (
              <img
                src={item.imageSrc}
                alt={itemTitle}
                width={1280}
                height={760}
                className="mx-auto block max-h-[44vh] w-full object-contain"
              />
            ) : (
              <div className="aspect-[16/10] max-h-[44vh] w-full">
                <ShowcaseCardArt
                  variant={item.artVariant}
                  title={itemTitle}
                  slot={item.slot}
                />
              </div>
            )}
          </div>

          {/* Project title & concise description */}
          <div className="mt-4">
            <h2
              id="showcase-modal-title"
              className="font-display text-xl font-extrabold tracking-tight text-fg sm:text-2xl"
            >
              {itemTitle}
            </h2>
            <p className="mt-1.5 text-pretty text-sm leading-relaxed text-fg-muted">
              {itemDescription}
            </p>
          </div>

          {/* Footer controls & slot indicator */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-bg/75 px-3.5 text-xs font-semibold text-fg transition-colors hover:bg-surface-elevated active:scale-95 sm:px-4 sm:text-sm"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    d="M10 3.5L5.5 8 10 12.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{pick('Sebelumnya', 'Previous')}</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-bg/75 px-3.5 text-xs font-semibold text-fg transition-colors hover:bg-surface-elevated active:scale-95 sm:px-4 sm:text-sm"
              >
                <span>{pick('Berikutnya', 'Next')}</span>
                <svg
                  viewBox="0 0 16 16"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    d="M6 3.5L10.5 8 6 12.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="hidden items-center gap-1.5 sm:flex"
                aria-hidden="true"
              >
                {items.map((entry, idx) => (
                  <button
                    key={entry.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => onSelectIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      idx === activeIndex
                        ? 'w-5 bg-accent'
                        : 'w-1.5 bg-fg-muted/35 hover:bg-fg-muted/65'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover active:scale-95 sm:px-6 sm:text-sm"
              >
                {pick('Selesai', 'Done')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
