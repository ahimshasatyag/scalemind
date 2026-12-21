import { useEffect, useRef, useState } from 'react';
import { DEFAULT_CERTIFICATION_SLOTS } from '../data/certificationSlots';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function stageProgress(progress, start, end) {
  if (end <= start) return progress >= end ? 1 : 0;
  const clamped = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return easeOutCubic(clamped);
}

export function CertificationTrustSection({
  children,
  certificates,
  status = 'ready',
  errorMessage = 'Could not load certification container.',
  onRetry,
}) {
  const sectionRef = useRef(null);
  const [revealProgress, setRevealProgress] = useState(() => {
    if (typeof window === 'undefined') return 1;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    let rafId = 0;
    let current = 0;
    let target = 0;

    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return 0;

      const isDesktopSticky = window.innerWidth >= 768;
      if (isDesktopSticky) {
        const wrapper = el.parentElement;
        const revealDistance = Math.max(
          1,
          Math.min(el.offsetHeight, window.innerHeight * 0.92)
        );
        const wrapperBottom = wrapper
          ? wrapper.getBoundingClientRect().bottom
          : el.getBoundingClientRect().bottom;
        const remaining = Math.max(0, wrapperBottom - window.innerHeight);
        return Math.max(0, Math.min(1, 1 - remaining / revealDistance));
      }

      const rect = el.getBoundingClientRect();
      const triggerRange = Math.max(1, window.innerHeight * 0.72);
      return Math.max(0, Math.min(1, (window.innerHeight - rect.top) / triggerRange));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.002) {
        current = target;
        setRevealProgress(current);
        rafId = 0;
        return;
      }
      current += diff * 0.16;
      setRevealProgress(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      target = computeTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    target = computeTarget();
    current = target;
    setRevealProgress(current);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const slots = certificates ?? DEFAULT_CERTIFICATION_SLOTS;

  const glowStage = stageProgress(revealProgress, 0.05, 0.85);
  const watermarkStage = stageProgress(revealProgress, 0.04, 0.65);
  const headingStage = stageProgress(revealProgress, 0.2, 0.72);
  const subtitleStage = stageProgress(revealProgress, 0.3, 0.82);
  const containerStage = stageProgress(revealProgress, 0.38, 0.92);

  return (
    <section
      ref={sectionRef}
      id="certification-trust"
      aria-labelledby="certification-trust-heading"
      className="relative z-10 overflow-x-clip bg-bg text-fg md:sticky md:bottom-0"
    >
      {/* Centered theme blue radial gradient blooming in on scroll reveal */}
      <div
        aria-hidden="true"
        style={{
          opacity: glowStage,
          transform: `scale(${(0.84 + glowStage * 0.16).toFixed(4)})`,
        }}
        className="trust-center-gradient pointer-events-none absolute inset-0 z-0 will-change-transform"
      />

      {/* Main uncovered content area with top clearance below fixed Navbar */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-2xl text-center">
          {/* Masked scroll-reveal heading */}
          <div className="overflow-hidden pb-1">
            <h2
              id="certification-trust-heading"
              style={{
                transform: `translate3d(0, ${((1 - headingStage) * 105).toFixed(1)}%, 0)`,
                opacity: headingStage,
              }}
              className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.04em] text-fg will-change-transform sm:text-5xl lg:text-6xl"
            >
              Verified to Trust
            </h2>
          </div>

          <p
            style={{
              transform: `translate3d(0, ${((1 - subtitleStage) * 24).toFixed(1)}px, 0)`,
              opacity: subtitleStage,
            }}
            className="mt-3 text-pretty text-sm leading-relaxed text-fg-muted will-change-transform sm:text-base"
          >
            Dedicated certification container to present official credentials and
            verified service proof directly to clients.
          </p>
        </div>

        {/* Certification proof container */}
        <div
          aria-label="Certification proof container"
          style={{
            transform: `translate3d(0, ${((1 - containerStage) * 38).toFixed(1)}px, 0) scale(${(0.95 + containerStage * 0.05).toFixed(4)})`,
            opacity: containerStage,
          }}
          className="liquid-glass mt-7 rounded-3xl border p-5 will-change-transform sm:mt-8 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
            <span className="text-xs font-semibold tracking-wide text-fg">
              Certification Proof Container
            </span>
            <span className="text-xs font-medium text-fg-muted">
              [Placeholder Container]
            </span>
          </div>

          {status === 'loading' ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 grid gap-4 md:grid-cols-12"
            >
              <span className="sr-only">Loading certification container...</span>
              <div className="aspect-[16/10] animate-pulse rounded-2xl border border-border bg-surface-elevated md:col-span-7" />
              <div className="grid gap-4 md:col-span-5">
                <div className="aspect-[16/8] animate-pulse rounded-2xl border border-border bg-surface-elevated" />
                <div className="aspect-[16/8] animate-pulse rounded-2xl border border-border bg-surface-elevated" />
              </div>
            </div>
          ) : status === 'error' ? (
            <div className="mt-5 rounded-2xl border border-border bg-surface-elevated p-8 text-center">
              <p className="text-sm font-semibold text-fg">{errorMessage}</p>
              <p className="mt-1 text-xs text-fg-muted">
                Verify your certification source and try again.
              </p>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  Retry Container
                </button>
              ) : null}
            </div>
          ) : children ? (
            <div className="mt-5">{children}</div>
          ) : slots.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-border bg-bg/60 p-8 text-center">
              <p className="text-sm font-semibold text-fg">
                No certification items placed in this container yet.
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                Pass children or certification entries into CertificationTrustSection
                when ready.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-4 md:grid-cols-12">
              {slots.map((slot, index) => {
                const slotStage = stageProgress(
                  revealProgress,
                  0.44 + index * 0.08,
                  Math.min(1, 0.9 + index * 0.05)
                );

                return (
                  <div
                    key={slot.id}
                    style={{
                      transform: `translate3d(0, ${((1 - slotStage) * 24).toFixed(1)}px, 0)`,
                      opacity: slotStage,
                    }}
                    className={`liquid-glass flex flex-col justify-between rounded-2xl border border-dashed p-4 will-change-transform sm:p-5 ${
                      slot.featured
                        ? 'min-h-[168px] md:col-span-7 md:row-span-2'
                        : 'min-h-[88px] md:col-span-5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-accent-text">
                        SLOT {slot.slot}
                      </span>
                      <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg-muted">
                        Container
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-base font-bold text-fg">
                        {slot.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                        {slot.hint}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Full-bleed edge-to-edge display watermark with vertical fade mask matching reference video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden select-none"
      >
        <div
          style={{
            transform: `translate3d(0, ${((1 - watermarkStage) * 34).toFixed(1)}%, 0)`,
            opacity: watermarkStage,
          }}
          className="w-full text-fg/[0.11] will-change-transform dark:text-light/[0.1]"
        >
          <svg
            viewBox="0 0 1000 138"
            className="watermark-fade-mask block h-auto w-full"
            preserveAspectRatio="xMidYMax meet"
          >
            <text
              x="500"
              y="132"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="var(--font-display)"
              fontWeight="800"
              fontSize="174"
              textLength="992"
              lengthAdjust="spacing"
            >
              SCALEMIND
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom breathing space for watermark clearance */}
      <div className="relative z-10 h-12 sm:h-16" />
    </section>
  );
}
