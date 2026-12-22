import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/i18n';
import { PRICING_MODES, PRICING_PLANS } from '../data/pricingPlans';
import { PricingInquiryModal } from './PricingInquiryModal';

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function FeatureItemIcon({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 18 18" className="mt-0.5 size-4 shrink-0 text-fg-muted" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="2.5" y="3.5" width="13" height="11" rx="2" />
        <path d="M2.5 7.5h13" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 18 18" className="mt-0.5 size-4 shrink-0 text-fg-muted" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M9 2.5L15 5.8v6.4L9 15.5 3 12.2V5.8L9 2.5z" strokeLinejoin="round" />
        <path d="M9 9v6.5M9 9l6-3.2M9 9L3 5.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" className="mt-0.5 size-4 shrink-0 text-fg-muted" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M3.5 13.5V9.5M9 13.5V4.5M14.5 13.5V7.5" strokeLinecap="round" />
    </svg>
  );
}

function RollingPrice({ plan, modeIndex }) {
  const { pick, localize } = useLanguage();
  const projectLabel = plan.projectPrice;
  const retainerLabel = plan.retainerPrice;

  return (
    <div className="mt-6">
      <span className="block text-[11px] font-medium text-fg-muted">
        {pick('Mulai dari', 'Starting from')}
      </span>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <div className="h-10 overflow-hidden">
          <div
            style={{
              transform: `translate3d(0, -${modeIndex * 50}%, 0)`,
            }}
            className="transition-transform duration-300 ease-out motion-reduce:transition-none"
          >
            <span className="flex h-10 items-center whitespace-nowrap font-display text-3xl font-extrabold leading-none tracking-tight text-fg tabular-nums">
              {projectLabel}
            </span>
            <span className="flex h-10 items-center whitespace-nowrap font-display text-3xl font-extrabold leading-none tracking-tight text-fg tabular-nums">
              {retainerLabel}
            </span>
          </div>
        </div>

        <div className="h-5 overflow-hidden">
          <div
            style={{
              transform: `translate3d(0, -${modeIndex * 50}%, 0)`,
            }}
            className="transition-transform duration-300 ease-out motion-reduce:transition-none"
          >
            <span className="flex h-5 items-center whitespace-nowrap text-xs font-medium leading-none text-fg-muted">
              {localize(PRICING_MODES[0].unit)}
            </span>
            <span className="flex h-5 items-center whitespace-nowrap text-xs font-medium leading-none text-fg-muted">
              {localize(PRICING_MODES[1].unit)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MorphPricingButton({
  label,
  highlighted,
  isMorphing,
  onClick,
}) {
  const { pick } = useLanguage();

  return (
    <div className="mt-6 flex w-full justify-center">
      <button
        type="button"
        disabled={isMorphing}
        aria-busy={isMorphing}
        onClick={onClick}
        className={`relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full text-sm font-semibold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isMorphing
            ? highlighted
              ? 'w-12 bg-accent text-accent-fg shadow-[0_10px_28px_rgba(4,33,207,0.42)]'
              : 'w-12 bg-primary text-light shadow-[0_10px_24px_rgba(8,8,8,0.28)] dark:bg-light dark:text-primary'
            : highlighted
              ? 'w-full bg-accent px-5 text-accent-fg shadow-[0_12px_28px_rgba(4,33,207,0.34)] hover:bg-accent-hover active:scale-[0.98]'
              : 'w-full bg-primary px-5 text-light shadow-[0_10px_24px_rgba(8,8,8,0.22)] hover:opacity-90 active:scale-[0.98] dark:bg-light dark:text-primary'
        }`}
      >
        <span
          className={`whitespace-nowrap transition-all duration-300 motion-reduce:transition-none ${
            !isMorphing
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none absolute -translate-y-3 scale-90 opacity-0'
          }`}
        >
          {label}
        </span>

        <span
          aria-hidden={!isMorphing}
          className={`inline-flex items-center justify-center transition-all duration-300 motion-reduce:transition-none ${
            isMorphing
              ? 'scale-100 opacity-100'
              : 'pointer-events-none absolute scale-50 opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5 animate-spin motion-reduce:animate-none"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="2.6"
            />
            <path
              d="M21 12a9 9 0 0 0-9-9"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="sr-only">
            {pick('Membuka ringkasan paket...', 'Opening plan summary...')}
          </span>
        </span>
      </button>
    </div>
  );
}

export function PricingSection({
  plans = PRICING_PLANS,
  status = 'ready',
  errorMessage,
  onRetry,
}) {
  const { pick, localize } = useLanguage();
  const [modeIndex, setModeIndex] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [morphingPlanId, setMorphingPlanId] = useState(null);
  const morphTimerRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const coverSheetRef = useRef(null);
  const tiltedSheetRef = useRef(null);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return undefined;

    const sheet = coverSheetRef.current;
    const tilted = tiltedSheetRef.current;
    if (!sheet || !tilted) return undefined;

    let rafId = 0;
    let current = 0;
    let target = 0;
    let isNearViewport = false;

    const applyProgress = (progress) => {
      const rawStraighten = Math.max(0, Math.min(1, (progress - 0.18) / 0.56));
      const straighten = easeInOutQuad(rawStraighten);
      if (straighten >= 0.999) {
        tilted.style.transform = 'none';
        return;
      }
      const sheetRotateDeg = (1 - straighten) * 18;
      const sheetTranslateX = (1 - straighten) * 26;
      const sheetScale = 0.94 + straighten * 0.06;

      tilted.style.transform = `translate3d(${sheetTranslateX.toFixed(2)}%, 0, 0) rotate(${sheetRotateDeg.toFixed(2)}deg) scale(${sheetScale.toFixed(4)})`;
    };

    const computeTarget = () => {
      const vh = Math.max(1, window.innerHeight);
      const rect = sheet.getBoundingClientRect();
      const raw = (vh - rect.top) / vh;
      return Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0015) {
        current = target;
        applyProgress(current);
        rafId = 0;
        return;
      }
      current += diff * 0.16;
      applyProgress(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      if (!isNearViewport) return;
      target = computeTarget();
      if (Math.abs(target - current) > 0.001 && !rafId) {
        rafId = window.requestAnimationFrame(tick);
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
    observer.observe(sheet);

    target = computeTarget();
    current = target;
    applyProgress(current);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (morphTimerRef.current) {
        window.clearTimeout(morphTimerRef.current);
      }
    };
  }, []);

  const activeMode = PRICING_MODES[modeIndex] ?? PRICING_MODES[0];

  const handleOpenPlan = (plan, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    if (prefersReducedMotion) {
      setSelectedPlan(plan);
      return;
    }

    if (morphTimerRef.current) {
      window.clearTimeout(morphTimerRef.current);
    }
    setMorphingPlanId(plan.id);
    morphTimerRef.current = window.setTimeout(() => {
      setMorphingPlanId(null);
      setSelectedPlan(plan);
      morphTimerRef.current = null;
    }, 420);
  };

  const handleCloseModal = () => {
    setSelectedPlan(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.();
    });
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative z-30 scroll-mt-24 overflow-clip bg-bg"
    >
      {/* Inverted backdrop kept strictly above the bottom seam so it never bleeds into Other Products */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-16 z-0 bg-primary dark:bg-light"
      />

      <div ref={coverSheetRef} className="relative z-20">
        <div
          ref={tiltedSheetRef}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transformOrigin: '0% 0%',
                }
          }
          className="relative isolate overflow-x-clip bg-bg py-20 text-fg shadow-[0_-24px_64px_rgba(8,8,8,0.34)] will-change-transform sm:py-28 dark:shadow-[0_-24px_64px_rgba(0,0,0,0.75)]"
        >
          {/* Centered soft cobalt top wash mirroring reference pricing header */}
          <div
            aria-hidden="true"
            className="trust-center-gradient pointer-events-none absolute inset-x-0 top-0 z-0 h-[440px]"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Centered header + dashed highlight word + sliding pill mode toggle */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-heading"
            className="font-display text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] text-fg sm:text-5xl lg:text-6xl"
          >
            {pick('Paket yang tepat untuk', 'The right plan for')}
            <span className="mt-2 block">
              {pick('kebutuhan ', 'building ')}
              <span className="inline-block rounded-lg border border-dashed border-secondary/65 bg-secondary/10 px-3 py-0.5 text-fg dark:bg-secondary/20">
                {pick('Produk Anda', 'Your Product')}
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
            {pick(
              'Pilih layanan Website, Mobile, Desain, atau paket terpadu Website & Mobile sesuai kebutuhan proyek. Isi tarif resmi pada data pricing.',
              'Choose Website, Mobile, Design, or our bundled Website & Mobile plan to match your project scope. Update official rates in pricing data.'
            )}
          </p>

          {/* Animated sliding liquid-glass pill toggle */}
          <div className="liquid-glass mt-8 inline-flex rounded-full border p-1.5">
            <div
              role="group"
              aria-label={pick('Pilih skema paket', 'Choose pricing scheme')}
              className="relative grid grid-cols-2"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${modeIndex * 100}%, 0, 0)`,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-accent shadow-[0_6px_18px_rgba(4,33,207,0.34)] transition-transform duration-300 ease-out motion-reduce:transition-none"
              />
              {PRICING_MODES.map((mode, idx) => {
                const isActive = idx === modeIndex;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setModeIndex(idx)}
                    aria-pressed={isActive}
                    className={`relative z-10 inline-flex min-h-11 min-w-[138px] items-center justify-center rounded-full px-5 text-xs font-semibold transition-colors sm:min-w-[154px] sm:text-sm ${
                      isActive ? 'text-accent-fg' : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {localize(mode.label)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* UI States: loading, error, empty, ready */}
        {status === 'loading' ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
          >
            <span className="sr-only">
              {pick('Memuat daftar paket harga...', 'Loading pricing plans...')}
            </span>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="min-h-[500px] animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-border bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-fg">
              {errorMessage ??
                pick('Gagal memuat daftar paket harga.', 'Failed to load pricing plans.')}
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              {pick(
                'Periksa sumber data paket dan coba muat ulang.',
                'Check your pricing data source and try again.'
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
        ) : plans.length === 0 ? (
          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-fg">
              {pick(
                'Belum ada paket harga yang tersedia.',
                'No pricing plans available yet.'
              )}
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              {pick(
                'Tambahkan paket pada src/features/home/data/pricingPlans.js.',
                'Add plans in src/features/home/data/pricingPlans.js.'
              )}
            </p>
          </div>
        ) : (
          /* 4-column responsive pricing cards: Website, Mobile, Desain, Website & Mobile */
          <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => {
              const isHighlighted = Boolean(plan.highlighted);

              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 sm:p-7 ${
                    isHighlighted
                      ? 'liquid-glass-accent'
                      : 'liquid-glass hover:border-secondary/50'
                  }`}
                >
                  <div>
                    <div className="flex flex-col sm:min-h-[144px] xl:min-h-[168px]">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-extrabold tracking-tight text-fg">
                          {localize(plan.name)}
                        </h3>
                        {plan.badge ? (
                          <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-accent-fg">
                            {localize(plan.badge)}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-fg-muted sm:text-sm">
                        {localize(plan.description)}
                      </p>
                    </div>

                    {/* Animated vertical rolling price slot */}
                    <RollingPrice plan={plan} modeIndex={modeIndex} />

                    {/* Morphing pill CTA button */}
                    <MorphPricingButton
                      label={localize(plan.ctaLabel)}
                      highlighted={isHighlighted}
                      isMorphing={morphingPlanId === plan.id}
                      onClick={(event) => handleOpenPlan(plan, event.currentTarget)}
                    />

                    {/* Top 3 core highlights */}
                    <ul className="mt-6 space-y-3">
                      {plan.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-fg sm:text-[13px]"
                        >
                          <FeatureItemIcon index={idx} />
                          <span>{localize(item)}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Divider + included checklist */}
                    <div className="mt-6 border-t border-border pt-5">
                      <p className="text-xs font-semibold text-fg">
                        {localize(plan.includedHeading)}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {plan.included.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-fg-muted sm:text-[13px]"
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
                              <path
                                d="M6.2 9.2l1.8 1.8 3.8-4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span>{localize(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
          </div>
        </div>
      </div>

      <PricingInquiryModal
        plan={selectedPlan}
        mode={activeMode}
        onClose={handleCloseModal}
      />
    </section>
  );
}
