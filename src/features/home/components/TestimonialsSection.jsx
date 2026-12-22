import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/i18n';
import { TESTIMONIAL_COLUMNS } from '../data/testimonialItems';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function TestimonialCard({ item, isDuplicate }) {
  const { localize } = useLanguage();
  const glowRef = useRef(null);

  const handleMouseMove = (event) => {
    const glow = glowRef.current;
    if (!glow) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    glow.style.background = `radial-gradient(circle 220px at ${x.toFixed(1)}% ${y.toFixed(1)}%, color-mix(in srgb, var(--palette-secondary) 28%, transparent), color-mix(in srgb, var(--palette-tertiary) 18%, transparent) 48%, transparent 78%)`;
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      tabIndex={isDuplicate ? -1 : 0}
      className="liquid-glass-inverted group relative overflow-hidden rounded-2xl border p-6 text-left text-light transition-colors duration-300 hover:border-secondary/75 focus-visible:border-secondary dark:text-primary"
    >
      {/* Interactive cobalt/indigo hover glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      <div className="relative z-10 flex flex-col justify-between gap-6">
        <p className="text-sm leading-relaxed text-light sm:text-[15px] dark:text-primary">
          &ldquo;{localize(item.quote)}&rdquo;
        </p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-accent-fg transition-transform duration-200 group-hover:scale-105"
            >
              {item.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-light dark:text-primary">
                {localize(item.author)}
              </p>
              <p className="truncate text-xs text-[#A0A0AC] dark:text-[#42424A]">
                {localize(item.role)}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-md border border-light/14 bg-primary/80 px-2.5 py-1 text-[11px] font-semibold text-[#8096FF] dark:border-primary/14 dark:bg-light/80 dark:text-secondary">
            {localize(item.category)}
          </span>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection({
  columns = TESTIMONIAL_COLUMNS,
  status = 'ready',
  errorMessage,
  onRetry,
}) {
  const { pick } = useLanguage();
  const portalRef = useRef(null);
  const invertedLayerRef = useRef(null);
  const marqueeStageRef = useRef(null);
  const [isMarqueeInView, setIsMarqueeInView] = useState(false);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const stage = marqueeStageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsMarqueeInView(entry.isIntersecting),
      { rootMargin: '150px 0px' }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [status]);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return undefined;

    const portal = portalRef.current;
    const invertedLayer = invertedLayerRef.current;
    if (!portal || !invertedLayer) return undefined;

    let rafId = 0;
    let current = 0;
    let target = 0;
    let isNearViewport = false;

    const applyClip = (progress) => {
      const eased = easeInOutCubic(Math.min(1, progress / 0.72));
      if (eased >= 0.999) {
        invertedLayer.style.clipPath = 'none';
        invertedLayer.style.webkitClipPath = 'none';
        return;
      }
      const insetY = (1 - eased) * 24;
      const insetX = (1 - eased) * 10;
      const cornerRadius = (1 - eased) * 24;
      const rectClip = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${cornerRadius.toFixed(1)}px)`;
      invertedLayer.style.clipPath = rectClip;
      invertedLayer.style.webkitClipPath = rectClip;
    };

    const computeTarget = () => {
      const rect = portal.getBoundingClientRect();
      const travel = Math.max(1, portal.offsetHeight - window.innerHeight);
      const raw = -rect.top / travel;
      return Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0015) {
        current = target;
        applyClip(current);
        rafId = 0;
        return;
      }
      current += diff * 0.14;
      applyClip(current);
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
    observer.observe(portal);

    target = computeTarget();
    current = target;
    applyClip(current);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion]);

  const hasItems = columns.some((col) => col.items && col.items.length > 0);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative z-30 bg-bg text-fg"
    >
      {/* Rectangular expanding inversion transition on "Kata Mereka / tentang hasil kerja kami" */}
      {!prefersReducedMotion ? (
        <div ref={portalRef} className="relative h-[160dvh] w-full bg-bg">
          <div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden bg-bg">
            {/* Base layer: normal theme colors */}
            <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-fg">
              <h2
                id="testimonials-heading"
                className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
              >
                {pick('Kata Mereka', 'What Clients Say')}
                <span className="mt-1.5 block text-fg-muted">
                  {pick('tentang hasil kerja kami', 'about our work')}
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
                {pick(
                  'Arahkan kursor pada kartu untuk menyorot dan menjeda kolom. Ganti isi placeholder dengan testimoni asli klien Anda di data testimoni.',
                  'Hover over any card to highlight and pause its column. Replace the placeholder copy with authentic client reviews in the testimonials data.'
                )}
              </p>
            </div>

            {/* Expanding rectangular inverted layer */}
            <div
              ref={invertedLayerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-primary text-light will-change-[clip-path] dark:bg-light dark:text-primary"
            >
              <div className="mx-auto max-w-4xl px-4 text-center">
                <p className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                  {pick('Kata Mereka', 'What Clients Say')}
                  <span className="mt-1.5 block opacity-70">
                    {pick('tentang hasil kerja kami', 'about our work')}
                  </span>
                </p>
                <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed opacity-75 sm:text-base">
                  {pick(
                    'Arahkan kursor pada kartu untuk menyorot dan menjeda kolom. Ganti isi placeholder dengan testimoni asli klien Anda di data testimoni.',
                    'Hover over any card to highlight and pause its column. Replace the placeholder copy with authentic client reviews in the testimonials data.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-primary px-4 pt-20 text-center text-light sm:px-8 dark:bg-light dark:text-primary">
          <div className="mx-auto max-w-2xl">
            <h2
              id="testimonials-heading"
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl"
            >
              {pick('Kata Mereka', 'What Clients Say')}
              <span className="mt-1 block opacity-70">
                {pick('tentang hasil kerja kami', 'about our work')}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed opacity-75 sm:text-base">
              {pick(
                'Arahkan kursor pada kartu untuk menyorot dan menjeda kolom. Ganti isi placeholder dengan testimoni asli klien Anda di data testimoni.',
                'Hover over any card to highlight and pause its column. Replace the placeholder copy with authentic client reviews in the testimonials data.'
              )}
            </p>
          </div>
        </div>
      )}

      {/* Inverted canvas seamlessly continuing the expanded rectangle (#080808 in Light Mode, #E0E0E0 in Dark Mode) */}
      <div className="relative z-10 -mt-px bg-primary text-light dark:bg-light dark:text-primary">
        <div className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-8 sm:pt-8 sm:pb-24">
          {/* UI States: loading, error, empty, ready */}
          {status === 'loading' ? (
            <div
              role="status"
              aria-live="polite"
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              <span className="sr-only">
                {pick('Memuat testimoni...', 'Loading testimonials...')}
              </span>
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-48 animate-pulse rounded-2xl border border-light/14 bg-[#14141E] dark:border-primary/14 dark:bg-[#EAEAEA]"
                />
              ))}
            </div>
          ) : status === 'error' ? (
            <div className="mx-auto max-w-md rounded-3xl border border-light/14 bg-[#12121B] p-8 text-center dark:border-primary/14 dark:bg-[#EAEAEA]">
              <p className="text-sm font-semibold">
                {errorMessage ??
                  pick('Gagal memuat daftar testimoni.', 'Failed to load testimonials.')}
              </p>
              <p className="mt-1 text-xs opacity-75">
                {pick(
                  'Periksa sumber data testimoni dan coba muat ulang.',
                  'Check your testimonials data source and try again.'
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
          ) : !hasItems ? (
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-light/20 bg-[#12121B] p-8 text-center dark:border-primary/20 dark:bg-[#EAEAEA]">
              <p className="text-sm font-semibold">
                {pick(
                  'Belum ada testimoni terverifikasi yang ditambahkan.',
                  'No verified testimonials added yet.'
                )}
              </p>
              <p className="mt-1 text-xs opacity-75">
                {pick(
                  'Tambahkan ulasan asli klien pada src/features/home/data/testimonialItems.js.',
                  'Add real client reviews in src/features/home/data/testimonialItems.js.'
                )}
              </p>
            </div>
          ) : (
            /* 3-column alternating vertical marquee stage with top/bottom soft fades matching inverted canvas */
            <div
              ref={marqueeStageRef}
              className="relative h-[540px] overflow-hidden sm:h-[600px]"
            >
              {/* Top fade mask blending seamlessly into inverted canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-primary via-primary/85 to-transparent sm:h-24 dark:from-light dark:via-light/85"
              />

              {/* 3 vertical columns (1 col mobile, 2 cols tablet, 3 cols desktop) */}
              <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {columns.slice(0, 3).map((column, colIndex) => {
                  const trackClass =
                    column.direction === 'down'
                      ? 'testimonial-track-down'
                      : 'testimonial-track-up';

                  const visibilityClass =
                    colIndex === 1
                      ? 'hidden md:block'
                      : colIndex === 2
                        ? 'hidden lg:block'
                        : 'block';

                  return (
                    <div
                      key={column.id}
                      className={`testimonial-col relative h-full overflow-hidden ${visibilityClass}`}
                    >
                      <div
                        className={trackClass}
                        data-paused={!isMarqueeInView ? 'true' : 'false'}
                        style={{ '--marquee-duration': column.duration }}
                      >
                        {[0, 1].map((copyIndex) => (
                          <div
                            key={copyIndex}
                            aria-hidden={copyIndex === 1 ? 'true' : undefined}
                            className="flex flex-col gap-5 pb-5"
                          >
                            {column.items.map((item) => (
                              <TestimonialCard
                                key={`${copyIndex}-${item.id}`}
                                item={item}
                                isDuplicate={copyIndex === 1}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom fade mask blending seamlessly into inverted canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-primary via-primary/85 to-transparent sm:h-24 dark:from-light dark:via-light/85"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
