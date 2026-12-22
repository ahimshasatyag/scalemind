import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/i18n';
import { SERVICE_ITEMS } from '../data/serviceItems';
import { ServiceDetailModal } from './ServiceDetailModal';
import { ServiceIcon } from './ServiceIcon';

const STICKY_TOP_OFFSETS = [
  'top-20 lg:top-24',
  'top-24 lg:top-32',
  'top-28 lg:top-40',
];
const STICKY_TOP_MOBILE_PX = [80, 96, 112];
const STICKY_TOP_DESKTOP_PX = [96, 128, 160];

export function ServicesSection({
  items = SERVICE_ITEMS,
  status = 'ready',
  errorMessage,
  onRetry,
}) {
  const { pick, localize } = useLanguage();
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
        if (idx < rects.length - 1) {
          const nextRect = rects[idx + 1];
          if (nextRect) {
            const topPxList = isDesktop
              ? STICKY_TOP_DESKTOP_PX
              : STICKY_TOP_MOBILE_PX;
            const overlapStart = vh * 0.85;
            const overlapEnd = topPxList[idx + 1] ?? (isDesktop ? 160 : 112);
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
    const topPxList = isDesktop ? STICKY_TOP_DESKTOP_PX : STICKY_TOP_MOBILE_PX;
    const topOffset = topPxList[index] ?? (isDesktop ? 160 : 112);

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
              {pick('Layanan ScaleMind', 'ScaleMind Services')}
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-fg sm:text-5xl"
            >
              {pick('Solusi Digital', 'Digital Solutions')}
              <span className="mt-1 block text-fg-muted">
                {pick('sesuai target Anda', 'tailored to your goals')}
              </span>
            </h2>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
              {pick(
                'Tiga layanan inti mulai dari perancangan antarmuka, pengembangan website, hingga aplikasi mobile siap rilis.',
                'Three core services covering interface design, web development, and launch-ready mobile applications.'
              )}
            </p>

            {/* Interactive vertical service index */}
            {status === 'ready' && items.length > 0 ? (
              <nav
                aria-label={pick('Daftar layanan', 'Service list')}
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
                          {localize(service.title)}
                        </span>
                      </span>
                      <span className="text-xs text-fg-muted">
                        {localize(service.subtitle)}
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
                <span className="sr-only">
                  {pick('Memuat daftar layanan...', 'Loading services...')}
                </span>
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="min-h-[340px] animate-pulse rounded-[28px] border border-border bg-surface"
                  />
                ))}
              </div>
            ) : status === 'error' ? (
              <div className="rounded-3xl border border-border bg-surface p-8 text-center">
                <p className="text-sm font-semibold text-fg">
                  {errorMessage ??
                    pick('Gagal memuat daftar layanan.', 'Failed to load services.')}
                </p>
                <p className="mt-1 text-xs text-fg-muted">
                  {pick(
                    'Periksa sumber data layanan dan coba muat ulang.',
                    'Check your service data source and try again.'
                  )}
                </p>
                {onRetry ? (
                  <button
                    type="button"
                    onClick={onRetry}
                    className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
                  >
                    {pick('Muat Ulang', 'Retry')}
                  </button>
                ) : null}
              </div>
            ) : items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
                <p className="text-sm font-semibold text-fg">
                  {pick('Belum ada layanan yang ditambahkan.', 'No services added yet.')}
                </p>
                <p className="mt-1 text-xs text-fg-muted">
                  {pick(
                    'Tambahkan data pada src/features/services/data/serviceItems.js.',
                    'Add entries to src/features/services/data/serviceItems.js.'
                  )}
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
                  const serviceTitle = localize(service.title);
                  const serviceSubtitle = localize(service.subtitle);
                  const serviceDescription = localize(service.description);

                  return (
                    <div
                      key={service.id}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      style={{ zIndex: index + 1 }}
                      className={
                        prefersReducedMotion
                          ? 'relative'
                          : `sticky ${stickyOffset}`
                      }
                    >
                      <article
                        ref={(el) => {
                          articleRefs.current[index] = el;
                        }}
                        className={`group relative isolate overflow-hidden rounded-[28px] border bg-surface p-7 will-change-transform sm:p-9 ${
                          index === activeIndex
                            ? 'border-secondary/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_50px_rgba(4,33,207,0.22)]'
                            : 'border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_18px_44px_rgba(8,8,8,0.14)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_18px_44px_rgba(0,0,0,0.5)]'
                        }`}
                      >
                        {/* Full-card subtly blurred architectural blueprint background */}
                        {service.imageSrc ? (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
                          >
                            <img
                              src={service.imageSrc}
                              alt=""
                              className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] max-w-none object-cover object-center blur-[3px] transition-transform duration-700 ease-out group-hover:scale-[1.04] dark:brightness-[0.5] dark:contrast-[1.15] dark:saturate-[1.15]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-bg/92 via-bg/70 to-bg/52 dark:from-primary/92 dark:via-primary/72 dark:to-tertiary/48" />
                          </div>
                        ) : null}

                        {/* Background parallax layer: oversized index */}
                        <div
                          ref={(el) => {
                            parallaxRefs.current[index] = el;
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute right-6 bottom-2 z-[1] select-none will-change-transform sm:right-8 sm:bottom-4"
                        >
                          <span className="font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em] text-fg/[0.06] sm:text-[9.5rem]">
                            {service.code}
                          </span>
                        </div>

                        {/* Foreground service content */}
                        <div className="relative z-10 flex min-h-[310px] flex-col justify-between sm:min-h-[340px]">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <span className="block text-xs font-semibold tracking-[0.14em] text-fg/80">
                                {service.indexLabel}
                              </span>
                              <div className="mt-6 text-fg">
                                <ServiceIcon
                                  variant={service.iconVariant}
                                  className="size-11"
                                />
                              </div>
                            </div>

                            <span className="rounded-full border border-border bg-bg/75 px-3.5 py-1.5 text-xs font-medium text-fg/85 backdrop-blur-sm">
                              {serviceSubtitle}
                            </span>
                          </div>

                          <div className="mt-12 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                            <div className="max-w-xl">
                              <h3 className="font-display text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
                                {serviceTitle}
                              </h3>
                              <p className="mt-3 text-sm leading-relaxed text-fg/80 sm:text-base">
                                {serviceDescription}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={(event) =>
                                handleOpenModal(index, event.currentTarget)
                              }
                              aria-label={pick(
                                `Lihat rincian layanan ${serviceTitle}`,
                                `View details for ${serviceTitle}`
                              )}
                              className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 text-xs font-semibold text-accent-fg shadow-[0_10px_24px_rgba(4,33,207,0.35)] transition-colors hover:bg-accent-hover active:scale-95 sm:text-sm"
                            >
                              {pick('Lihat Rincian', 'View Details')}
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
