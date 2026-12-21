import { useEffect, useRef } from 'react';
import { useLanguage } from '@/i18n';
import { ShowcaseCardArt } from './ShowcaseCardArt';

export function ShowcaseModal({ items, activeIndex, onClose, onSelectIndex }) {
  const { pick, localize } = useLanguage();
  const closeButtonRef = useRef(null);
  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!item) return undefined;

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
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, item, items.length, onClose, onSelectIndex]);

  if (!item) return null;

  const itemTitle = localize(item.title);
  const itemCategory = localize(item.category);
  const itemDescription = localize(item.description);

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative grid w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface text-fg shadow-2xl sm:grid-cols-[240px_1fr]">
        <div className="aspect-[3/4] w-full bg-primary sm:aspect-auto sm:min-h-[340px]">
          {item.imageSrc ? (
            <img
              src={item.imageSrc}
              alt={itemTitle}
              width={300}
              height={420}
              className="size-full object-cover"
            />
          ) : (
            <ShowcaseCardArt
              variant={item.artVariant}
              title={itemTitle}
              slot={item.slot}
            />
          )}
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-accent-text">
                  Slot {item.slot} / {String(items.length).padStart(2, '0')}
                </p>
                <h2
                  id="showcase-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-fg"
                >
                  {itemTitle}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={pick('Tutup pratinjau reel', 'Close reel preview')}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-surface-elevated text-fg transition-colors hover:bg-bg active:scale-95"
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

            <p className="mt-2 text-xs font-medium text-fg-muted">
              {itemCategory}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              {itemDescription}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface-elevated px-4 text-sm font-medium text-fg transition-colors hover:bg-bg active:scale-95"
              >
                {pick('Sebelumnya', 'Previous')}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-11 items-center rounded-lg border border-border bg-surface-elevated px-4 text-sm font-medium text-fg transition-colors hover:bg-bg active:scale-95"
              >
                {pick('Berikutnya', 'Next')}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover active:scale-95"
            >
              {pick('Selesai', 'Done')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
