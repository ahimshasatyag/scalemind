import { useRef, useState } from 'react';
import { PRICING_MODES, PRICING_PLANS } from '../data/pricingPlans';
import { PricingInquiryModal } from './PricingInquiryModal';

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
  const projectLabel = plan.projectPrice;
  const retainerLabel = plan.retainerPrice;

  return (
    <div className="mt-6">
      <span className="block text-[11px] font-medium text-fg-muted">
        Mulai dari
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
              {PRICING_MODES[0].unit}
            </span>
            <span className="flex h-5 items-center whitespace-nowrap text-xs font-medium leading-none text-fg-muted">
              {PRICING_MODES[1].unit}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingSection({
  plans = PRICING_PLANS,
  status = 'ready',
  errorMessage = 'Gagal memuat daftar paket harga.',
  onRetry,
}) {
  const [modeIndex, setModeIndex] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const lastTriggerRef = useRef(null);

  const activeMode = PRICING_MODES[modeIndex] ?? PRICING_MODES[0];

  const handleOpenPlan = (plan, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setSelectedPlan(plan);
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
      className="relative z-30 isolate overflow-x-clip border-t border-border bg-bg py-20 text-fg sm:py-28"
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
            Paket yang tepat untuk
            <span className="mt-2 block">
              kebutuhan{' '}
              <span className="inline-block rounded-lg border border-dashed border-secondary/65 bg-secondary/10 px-3 py-0.5 text-fg dark:bg-secondary/20">
                Produk Anda
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
            Pilih layanan Website, Mobile, Desain, atau paket terpadu Website &amp;
            Mobile sesuai kebutuhan proyek. Isi tarif resmi pada data pricing.
          </p>

          {/* Animated sliding liquid-glass pill toggle */}
          <div className="liquid-glass mt-8 inline-flex rounded-full border p-1.5">
            <div
              role="group"
              aria-label="Pilih skema paket"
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
                    className={`relative z-10 inline-flex min-h-11 min-w-[138px] items-center justify-center rounded-full px-5 text-xs font-semibold transition-colors sm:min-w-[154px] sm:text-sm ${isActive ? 'text-accent-fg' : 'text-fg-muted hover:text-fg'
                      }`}
                  >
                    {mode.label}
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
            <span className="sr-only">Memuat daftar paket harga...</span>
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="min-h-[500px] animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-border bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-fg">{errorMessage}</p>
            <p className="mt-1 text-xs text-fg-muted">
              Periksa sumber data paket dan coba muat ulang.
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
        ) : plans.length === 0 ? (
          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-dashed border-border bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-fg">
              Belum ada paket harga yang tersedia.
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              Tambahkan paket pada src/features/home/data/pricingPlans.js.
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
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-fg">
                        {plan.name}
                      </h3>
                      {plan.badge ? (
                        <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold text-accent-fg">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-2.5 min-h-[60px] text-xs leading-relaxed text-fg-muted sm:text-sm">
                      {plan.description}
                    </p>

                    {/* Animated vertical rolling price slot */}
                    <RollingPrice plan={plan} modeIndex={modeIndex} />

                    {/* Prominent tactile CTA button */}
                    <button
                      type="button"
                      onClick={(event) => handleOpenPlan(plan, event.currentTarget)}
                      className={`mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] ${isHighlighted
                          ? 'bg-accent text-accent-fg shadow-[0_12px_28px_rgba(4,33,207,0.34)] hover:bg-accent-hover'
                          : 'bg-primary text-light shadow-[0_10px_24px_rgba(8,8,8,0.22)] hover:opacity-90 dark:bg-light dark:text-primary'
                        }`}
                    >
                      {plan.ctaLabel}
                    </button>

                    {/* Top 3 core highlights */}
                    <ul className="mt-6 space-y-3">
                      {plan.highlights.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-fg sm:text-[13px]"
                        >
                          <FeatureItemIcon index={idx} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Divider + included checklist */}
                    <div className="mt-6 border-t border-border pt-5">
                      <p className="text-xs font-semibold text-fg">
                        {plan.includedHeading}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {plan.included.map((item) => (
                          <li
                            key={item}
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
                            <span>{item}</span>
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

      <PricingInquiryModal
        plan={selectedPlan}
        mode={activeMode}
        onClose={handleCloseModal}
      />
    </section>
  );
}
