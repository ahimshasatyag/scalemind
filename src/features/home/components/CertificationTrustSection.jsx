import { useEffect, useRef } from 'react';
import { useLanguage } from '@/i18n';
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
  errorMessage,
  onRetry,
}) {
  const { pick, localize } = useLanguage();
  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const containerRef = useRef(null);
  const watermarkRef = useRef(null);
  const slotRefs = useRef([]);

  const slots = certificates ?? DEFAULT_CERTIFICATION_SLOTS;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const applyProgress = (progress) => {
      const glowStage = stageProgress(progress, 0.05, 0.85);
      const watermarkStage = stageProgress(progress, 0.04, 0.65);
      const headingStage = stageProgress(progress, 0.2, 0.72);
      const subtitleStage = stageProgress(progress, 0.3, 0.82);
      const containerStage = stageProgress(progress, 0.38, 0.92);

      if (glowRef.current) {
        glowRef.current.style.opacity = String(glowStage);
        glowRef.current.style.transform = `scale(${(0.84 + glowStage * 0.16).toFixed(4)})`;
      }
      if (headingRef.current) {
        headingRef.current.style.transform = `translate3d(0, ${((1 - headingStage) * 105).toFixed(1)}%, 0)`;
        headingRef.current.style.opacity = String(headingStage);
      }
      if (subtitleRef.current) {
        subtitleRef.current.style.transform = `translate3d(0, ${((1 - subtitleStage) * 24).toFixed(1)}px, 0)`;
        subtitleRef.current.style.opacity = String(subtitleStage);
      }
      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(0, ${((1 - containerStage) * 38).toFixed(1)}px, 0) scale(${(0.95 + containerStage * 0.05).toFixed(4)})`;
        containerRef.current.style.opacity = String(containerStage);
      }
      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `translate3d(0, ${((1 - watermarkStage) * 34).toFixed(1)}%, 0)`;
        watermarkRef.current.style.opacity = String(watermarkStage);
      }

      const nodes = slotRefs.current;
      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        if (!node) continue;
        const slotStage = stageProgress(
          progress,
          0.44 + index * 0.08,
          Math.min(1, 0.9 + index * 0.05)
        );
        node.style.transform = `translate3d(0, ${((1 - slotStage) * 24).toFixed(1)}px, 0)`;
        node.style.opacity = String(slotStage);
      }
    };

    const section = sectionRef.current;
    const observeTarget = section?.parentElement ?? section;
    if (!observeTarget) return undefined;

    const syncStickyBottom = () => {
      const el = sectionRef.current;
      if (!el) return;
      const bottomOffset = Math.min(
        0,
        Math.round(window.innerHeight - el.offsetHeight)
      );
      el.style.bottom = `${bottomOffset}px`;
    };

    syncStickyBottom();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && section
        ? new ResizeObserver(syncStickyBottom)
        : null;
    if (section) {
      resizeObserver?.observe(section);
    }

    if (prefersReducedMotion) {
      applyProgress(1);
      window.addEventListener('resize', syncStickyBottom, { passive: true });
      return () => {
        resizeObserver?.disconnect();
        window.removeEventListener('resize', syncStickyBottom);
      };
    }

    let rafId = 0;
    let current = 0;
    let target = 0;
    let isNearViewport = true;

    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return 0;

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
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.002) {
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

    const handleResize = () => {
      syncStickyBottom();
      handleScroll();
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
      { rootMargin: '200px 0px' }
    );
    observer.observe(observeTarget);

    target = computeTarget();
    current = target;
    applyProgress(current);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [slots.length, status]);

  return (
    <section
      ref={sectionRef}
      id="certification-trust"
      aria-labelledby="certification-trust-heading"
      className="sticky bottom-0 z-10 flex min-h-svh scroll-mt-24 flex-col justify-between overflow-x-clip bg-bg text-fg"
    >
      {/* Centered theme blue radial gradient blooming in on scroll reveal */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="trust-center-gradient pointer-events-none absolute inset-0 z-0 will-change-transform"
      />

      {/* Main uncovered content area with responsive top clearance below fixed Navbar */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 pt-28 pb-6 sm:px-8 sm:pt-32 sm:pb-8 lg:pt-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Masked scroll-reveal heading */}
          <div className="overflow-hidden pb-1">
            <h2
              ref={headingRef}
              id="certification-trust-heading"
              className="font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-fg will-change-transform sm:text-5xl lg:text-[3.35rem]"
            >
              {pick('Terverifikasi & Tepercaya', 'Verified to Trust')}
            </h2>
          </div>

          <p
            ref={subtitleRef}
            className="mx-auto mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-fg-muted will-change-transform sm:text-base"
          >
            {pick(
              'Container sertifikasi khusus untuk menampilkan kredensial resmi dan bukti layanan terverifikasi langsung kepada klien.',
              'Dedicated certification container to present official credentials and verified service proof directly to clients.'
            )}
          </p>
        </div>

        {/* Certification proof container */}
        <div
          ref={containerRef}
          aria-label={pick('Container bukti sertifikasi', 'Certification proof container')}
          className="liquid-glass mt-6 rounded-3xl border p-4 will-change-transform sm:mt-7 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5">
            <span className="text-xs font-semibold tracking-wide text-fg">
              {pick('Container Bukti Sertifikasi', 'Certification Proof Container')}
            </span>
            <span className="text-xs font-medium text-fg-muted">
              {pick('[Container Placeholder]', '[Placeholder Container]')}
            </span>
          </div>

          {status === 'loading' ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 grid gap-4 md:grid-cols-12"
            >
              <span className="sr-only">
                {pick('Memuat container sertifikasi...', 'Loading certification container...')}
              </span>
              <div className="aspect-[16/10] animate-pulse rounded-2xl border border-border bg-surface-elevated md:col-span-7" />
              <div className="grid gap-4 md:col-span-5">
                <div className="aspect-[16/8] animate-pulse rounded-2xl border border-border bg-surface-elevated" />
                <div className="aspect-[16/8] animate-pulse rounded-2xl border border-border bg-surface-elevated" />
              </div>
            </div>
          ) : status === 'error' ? (
            <div className="mt-5 rounded-2xl border border-border bg-surface-elevated p-8 text-center">
              <p className="text-sm font-semibold text-fg">
                {errorMessage ??
                  pick(
                    'Gagal memuat container sertifikasi.',
                    'Could not load certification container.'
                  )}
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                {pick(
                  'Periksa sumber sertifikasi Anda lalu coba lagi.',
                  'Verify your certification source and try again.'
                )}
              </p>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  {pick('Muat Ulang Container', 'Retry Container')}
                </button>
              ) : null}
            </div>
          ) : children ? (
            <div className="mt-5">{children}</div>
          ) : slots.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-border bg-bg/60 p-8 text-center">
              <p className="text-sm font-semibold text-fg">
                {pick(
                  'Belum ada item sertifikasi di container ini.',
                  'No certification items placed in this container yet.'
                )}
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                {pick(
                  'Masukkan children atau entri sertifikasi ke CertificationTrustSection saat siap.',
                  'Pass children or certification entries into CertificationTrustSection when ready.'
                )}
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-4 md:grid-cols-12">
              {slots.map((slot, index) => (
                <div
                  key={slot.id}
                  ref={(el) => {
                    slotRefs.current[index] = el;
                  }}
                  className={`liquid-glass flex flex-col justify-between rounded-2xl border border-dashed p-4 will-change-transform sm:p-5 ${
                    slot.featured
                      ? 'min-h-[132px] sm:min-h-[144px] md:col-span-7 md:row-span-2'
                      : 'min-h-[70px] sm:min-h-[76px] md:col-span-5'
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
                      {localize(slot.label)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                      {localize(slot.hint)}
                    </p>
                  </div>
                </div>
              ))}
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
          ref={watermarkRef}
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
      <div className="relative z-10 h-6 sm:h-8" />
    </section>
  );
}
