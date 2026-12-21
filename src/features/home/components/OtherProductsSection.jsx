import { useRef, useState } from 'react';
import { OTHER_PRODUCTS } from '../data/otherProducts';
import { OtherProductArt } from './OtherProductArt';
import { OtherProductModal } from './OtherProductModal';

export function OtherProductsSection({
  products = OTHER_PRODUCTS,
  status = 'ready',
  errorMessage = 'Gagal memuat daftar produk lainnya.',
  onRetry,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const lastTriggerRef = useRef(null);

  const handleOpenProduct = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setActiveIndex(index);
  };

  const handleCloseModal = () => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.();
    });
  };

  return (
    <section
      id="other-products"
      aria-labelledby="other-products-heading"
      className="relative z-30 overflow-x-clip border-t border-border bg-bg py-20 text-fg sm:py-28"
    >
      {/* Shared SVG clipPath carving the clean concave bottom-right notch for the floating arrow button */}
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <defs>
          <clipPath id="other-product-notch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.06,0 H 0.94 Q 1,0 1,0.08 V 0.65 Q 1,0.73 0.94,0.73 H 0.86 Q 0.80,0.73 0.80,0.81 V 0.92 Q 0.80,1 0.74,1 H 0.06 Q 0,1 0,0.92 V 0.08 Q 0,0 0.06,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
            Other Products
          </p>
          <h2
            id="other-products-heading"
            className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-fg sm:text-5xl"
          >
            Produk Lainnya
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
            Eksplorasi produk dan utilitas digital lain yang kami bangun. Ganti slot
            placeholder dengan aset produk asli Anda di{' '}
            <code className="font-mono text-xs">otherProducts.js</code>.
          </p>
        </div>

        {/* UI States: loading, error, empty, ready */}
        {status === 'loading' ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-14 grid gap-7 md:grid-cols-3"
          >
            <span className="sr-only">Memuat produk lainnya...</span>
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="min-h-[400px] animate-pulse rounded-3xl border border-border bg-surface"
              />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="mx-auto mt-14 max-w-md rounded-3xl border border-border bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-fg">{errorMessage}</p>
            <p className="mt-1 text-xs text-fg-muted">
              Periksa data produk lainnya lalu coba muat ulang.
            </p>
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
              >
                Muat Ulang
              </button>
            ) : null}
          </div>
        ) : products.length === 0 ? (
          <div className="mx-auto mt-14 max-w-md rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-fg">
              Belum ada produk lain yang ditambahkan.
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              Tambahkan entri produk pada src/features/home/data/otherProducts.js.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {products.map((product, index) => (
              <article
                key={product.id}
                className="liquid-glass group flex flex-col justify-between rounded-3xl border p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-secondary/50 sm:p-5"
              >
                <div>
                  {/* Full-color visual (NO grayscale, NO year badge) with concave bottom-right cutout */}
                  <div className="relative aspect-[4/3] w-full">
                    <div
                      style={{
                        clipPath: 'url(#other-product-notch-clip)',
                        WebkitClipPath: 'url(#other-product-notch-clip)',
                      }}
                      className="size-full overflow-hidden bg-primary"
                    >
                      {product.imageSrc ? (
                        <img
                          src={product.imageSrc}
                          alt={product.title}
                          width={480}
                          height={360}
                          className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="size-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <OtherProductArt
                            variant={product.artVariant}
                            title={product.title}
                          />
                        </div>
                      )}
                    </div>

                    {/* Circular corner action button nested inside the concave cutout */}
                    <button
                      type="button"
                      onClick={(event) =>
                        handleOpenProduct(index, event.currentTarget)
                      }
                      aria-label={`Lihat detail ${product.title}`}
                      className="liquid-glass absolute right-0.5 bottom-0.5 inline-flex size-12 items-center justify-center rounded-full border text-fg transition-all duration-300 ease-out group-hover:border-secondary group-hover:bg-accent group-hover:bg-none group-hover:text-accent-fg group-hover:shadow-[0_12px_28px_rgba(4,33,207,0.4)] hover:scale-105 active:scale-95 sm:size-13"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 14L14 6" />
                        <path d="M7.5 6H14v6.5" />
                      </svg>
                    </button>
                  </div>

                  {/* Title & description */}
                  <div className="mt-5 px-1">
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-fg sm:text-2xl">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Category tags */}
                <div className="mt-5 flex flex-wrap gap-2 px-1 pb-1">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-bg/65 px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-fg-muted uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <OtherProductModal
        products={products}
        activeIndex={activeIndex}
        onClose={handleCloseModal}
        onSelectIndex={setActiveIndex}
      />
    </section>
  );
}
