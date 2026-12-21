import { useEffect, useRef, useState } from 'react';
import { SERVICE_ITEMS } from '../data/serviceItems';
import { ServiceDetailModal } from './ServiceDetailModal';
import { ServiceIcon } from './ServiceIcon';

const STICKY_TOP_OFFSETS = ['lg:top-24', 'lg:top-32', 'lg:top-40'];
const STICKY_TOP_PX = [96, 128, 160];

export function ServicesSection({
  items = SERVICE_ITEMS,
  status = 'ready',
  errorMessage = 'Gagal memuat daftar layanan.',
  onRetry,
}) {
  const sectionRef = useRef(null);
  const stackRef = useRef(null);
  const cardRefs = useRef([]);
  const articleRefs = useRef([]);
  const parallaxRefs = useRef([]);
  const lastTriggerRef = useRef(null);

  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeModalIndex, setActiveModalIndex] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined' || items.length === 0) return undefined;
    if (prefersReducedMotion) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    let rafId = 0;
    let isNearViewport = false;
    let lastActiveIdx = -1;

    const updateParallax = () => {
      rafId = 0;
      const vh = Math.max(1, window.innerHeight);
      const isDesktop = window.innerWidth >= 1024;
      const rects = items.map((_, idx) =>
        cardRefs.current[idx]?.getBoundingClientRect() ?? null
      );

      let currentActiveIdx = 0;

      for (let idx = 0; idx < rects.length; idx += 1) {
        const rect = rects[idx];
        const article = articleRefs.current[idx];
        const parallax = parallaxRefs.current[idx];
        if (!rect) continue;

        if (rect.top <= vh * 0.55) {
          currentActiveIdx = idx;
        }

        const cardCenter = rect.top + rect.height * 0.5;
        const progress = Math.max(
          -1,
          Math.min(1, (cardCenter - vh * 0.5) / (vh * 0.65))
        );
        const parallaxY = progress * -28;

        let recede = 0;
        if (isDesktop && idx < rects.length - 1) {
          const nextRect = rects[idx + 1];
          if (nextRect) {
            const overlapStart = vh * 0.85;
            const overlapEnd = STICKY_TOP_PX[idx + 1] ?? 160;
            const rawRecede =
              (overlapStart - nextRect.top) /
              Math.max(1, overlapStart - overlapEnd);
            recede = Math.max(0, Math.min(1, rawRecede));
          }
        }

        if (article) {
          const scale = 1 - recede * 0.055;
          const liftY = recede * -10;
          const cardOpacity = 1 - recede * 0.24;
          article.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          article.style.opacity = String(cardOpacity);
        }

        if (parallax) {
          parallax.style.transform = `translate3d(0, ${parallaxY.toFixed(1)}px, 0)`;
        }
      }

      if (currentActiveIdx !== lastActiveIdx) {
        lastActiveIdx = currentActiveIdx;
        setActiveIndex(currentActiveIdx);
      }
    };

    const handleScroll = () => {
      if (!isNearViewport) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) {
          handleScroll();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(section);

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [items, prefersReducedMotion]);

  const handleOpenModal = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setActiveModalIndex(index);
  };

  const handleCloseModal = () => {
    setActiveModalIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.();
    });
  };

  const handleScrollToCard = (index) => {
    const stack = stackRef.current;
    if (!stack) return;

    setActiveIndex(index);

    const stackTop = window.scrollY + stack.getBoundingClientRect().top;
    const computed = window.getComputedStyle(stack);
    const rowGap = parseFloat(computed.rowGap || computed.gap) || 40;

    let cardFlowTop = stackTop;
    for (let j = 0; j < index; j += 1) {
      const prevCard = cardRefs.current[j];
      if (prevCard) {
        cardFlowTop += prevCard.offsetHeight + rowGap;
      }
    }

    const isDesktop = window.innerWidth >= 1024;
    const topOffset = isDesktop ? (STICKY_TOP_PX[index] ?? 160) : 96;

    window.scrollTo({
      top: Math.max(0, cardFlowTop - topOffset),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative z-30 bg-bg py-20 text-fg sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left sticky editorial summary & vertical service index */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
              Layanan ScaleMind
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-fg sm:text-5xl"
            >
              Solusi Digital
              <span className="mt-1 block text-fg-muted">sesuai target Anda</span>
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
              Tiga layanan inti mulai dari perancangan antarmuka, pengembangan
              website, hingga aplikasi mobile siap rilis.
            </p>

            {/* Interactive vertical service index */}
            {status === 'ready' && items.length > 0 ? (
              <nav
                aria-label="Daftar layanan"
                className="mt-8 hidden space-y-2 lg:block"
              >
                {items.map((service, index) => {
                  const isCurrent = index === activeIndex;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleScrollToCard(index)}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`flex min-h-11 w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                        isCurrent
                          ? 'liquid-glass-accent text-fg'
                          : 'liquid-glass text-fg-muted hover:text-fg'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-xs font-bold tracking-[0.12em] ${
                            isCurrent ? 'text-accent-text' : 'text-fg-muted'
                          }`}
                        >
                          {service.code}
                        </span>
                        <span className="font-display text-sm font-bold">
                          {service.title}
                        </span>
                      </span>
                      <span className="text-xs text-fg-muted">
                        {service.subtitle}
                      </span>
                    </button>
                  );
                })}
              </nav>
            ) : null}
          </div>

          {/* Right vertical parallax stacking cards */}
          <div className="lg:col-span-8">
            {status === 'loading' ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <span className="sr-only">Memuat daftar layanan...</span>
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="min-h-[340px] animate-pulse rounded-[28px] border border-border bg-surface"
                  />
                ))}
              </div>
            ) : status === 'error' ? (
              <div className="rounded-3xl border border-border bg-surface p-8 text-center">
                <p className="text-sm font-semibold text-fg">{errorMessage}</p>
                <p className="mt-1 text-xs text-fg-muted">
                  Periksa sumber data layanan dan coba muat ulang.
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
            ) : items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
                <p className="text-sm font-semibold text-fg">
                  Belum ada layanan yang ditambahkan.
                </p>
                <p className="mt-1 text-xs text-fg-muted">
                  Tambahkan data pada src/features/services/data/serviceItems.js.
                </p>
              </div>
            ) : (
              <div
                ref={stackRef}
                className="flex flex-col gap-6 sm:gap-8 lg:gap-10"
              >
                {items.map((service, index) => {
                  const stickyOffset =
                    STICKY_TOP_OFFSETS[index] ?? 'lg:top-40';

                  return (
                    <div
                      key={service.id}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      className={
                        prefersReducedMotion
                          ? 'relative'
                          : `relative lg:sticky ${stickyOffset}`
                      }
                    >
                      <article
                        ref={(el) => {
                          articleRefs.current[index] = el;
                        }}
                        className={`liquid-glass relative overflow-hidden rounded-[28px] border p-7 will-change-transform sm:p-9 ${
                          index === activeIndex ? 'liquid-glass-accent' : ''
                        }`}
                      >
                        {/* Background parallax layer: oversized index & soft geometric arc */}
                        <div
                          ref={(el) => {
                            parallaxRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute right-6 bottom-2 z-0 select-none will-change-transform sm:right-8 sm:bottom-4"
                        >
                          <span className="font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em] text-fg/[0.05] sm:text-[9.5rem]">
                            {service.code}
                          </span>
                        </div>

                        {/* Foreground service content */}
                        <div className="relative z-10 flex min-h-[310px] flex-col justify-between sm:min-h-[340px]">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <span className="block text-xs font-medium tracking-[0.14em] text-fg-muted">
                                {service.indexLabel}
                              </span>
                              <div className="mt-6 text-fg">
                                <ServiceIcon
                                  variant={service.iconVariant}
                                  className="size-11"
                                />
                              </div>
                            </div>

                            <span className="rounded-full border border-border bg-bg/75 px-3.5 py-1.5 text-xs font-medium text-fg-muted">
                              {service.subtitle}
                            </span>
                          </div>

                          <div className="mt-12 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                            <div className="max-w-xl">
                              <h3 className="font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
                                {service.title}
                              </h3>
                              <p className="mt-3 text-sm leading-relaxed text-fg-muted sm:text-base">
                                {service.description}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={(event) =>
                                handleOpenModal(index, event.currentTarget)
                              }
                              aria-label={`Lihat rincian layanan ${service.title}`}
                              className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover active:scale-95 sm:text-sm"
                            >
                              Lihat Rincian
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <ServiceDetailModal
        items={items}
        activeIndex={activeModalIndex}
        onClose={handleCloseModal}
        onSelectIndex={setActiveModalIndex}
      />
    </section>
  );
}
