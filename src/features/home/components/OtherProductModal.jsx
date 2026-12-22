import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '@/i18n';
import { OtherProductArt } from './OtherProductArt';

export function OtherProductModal({ products, activeIndex, onClose, onSelectIndex }) {
  const { pick, localize } = useLanguage();
  const closeBtnRef = useRef(null);
  const product = activeIndex !== null ? products[activeIndex] : null;

  useEffect(() => {
    if (!product || typeof document === 'undefined') return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % products.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + products.length) % products.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onSelectIndex, product, products.length]);

  if (!product || typeof document === 'undefined') return null;

  const productTitle = localize(product.title);
  const productDescription = localize(product.description);

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-primary/75 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="other-product-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="liquid-glass relative w-full max-w-2xl overflow-hidden rounded-3xl border bg-bg/90 text-fg">
        <div className="aspect-[4/3] w-full bg-primary sm:aspect-[16/9]">
          {product.imageSrc ? (
            <img
              src={product.imageSrc}
              alt={productTitle}
              width={640}
              height={360}
              className="size-full object-cover"
            />
          ) : (
            <OtherProductArt
              variant={product.artVariant}
              title={productTitle}
            />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
                {pick('Produk Lainnya', 'Other Product')} · Slot {product.slot}
              </p>
              <h3
                id="other-product-modal-title"
                className="mt-1 font-display text-2xl font-extrabold tracking-tight text-fg"
              >
                {productTitle}
              </h3>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={pick('Tutup pratinjau produk', 'Close product preview')}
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

          <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
            {productDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-bg/70 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-fg-muted uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onSelectIndex(
                    (activeIndex - 1 + products.length) % products.length
                  )
                }
                className="inline-flex min-h-11 items-center rounded-xl border border-border bg-bg/80 px-4 text-xs font-semibold text-fg hover:bg-surface-elevated"
              >
                {pick('Sebelumnya', 'Previous')}
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % products.length)}
                className="inline-flex min-h-11 items-center rounded-xl border border-border bg-bg/80 px-4 text-xs font-semibold text-fg hover:bg-surface-elevated"
              >
                {pick('Berikutnya', 'Next')}
              </button>
            </div>

            {product.href ? (
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-xs font-semibold text-accent-fg hover:bg-accent-hover"
              >
                {pick('Kunjungi Produk', 'Visit Product')}
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-xs font-semibold text-accent-fg hover:bg-accent-hover"
              >
                {pick('Tutup', 'Close')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
