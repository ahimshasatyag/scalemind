import { useEffect, useMemo, useRef, useState } from 'react';
import { GravityStarsBackground } from '@/components/animate-ui/backgrounds/gravity-stars';
import { useLanguage } from '@/i18n';
import { SHOWCASE_ITEMS } from '../data/showcaseItems';
import { ShowcaseCardArt } from './ShowcaseCardArt';
import { ShowcaseModal } from './ShowcaseModal';

export function HomeHero({
  items = SHOWCASE_ITEMS,
  status = 'ready',
  errorMessage,
  onRetry,
}) {
  const { pick, localize } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);
  const [isMarqueeInView, setIsMarqueeInView] = useState(true);
  const marqueeViewportRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    const viewport = marqueeViewportRef.current;
    if (!viewport || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsMarqueeInView(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const featuredIndex = useMemo(() => {
    const idx = items.findIndex((entry) => entry.featured);
    return idx >= 0 ? idx : Math.floor(items.length / 2);
  }, [items]);

  const handleOpenModal = (index, triggerEl) => {
    if (items.length === 0) return;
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
      aria-labelledby="home-hero-heading"
      className="relative isolate flex min-h-screen w-full flex-col justify-between overflow-x-clip bg-bg text-fg"
    >
      {/* Interactive Gravity Stars layer pinned behind the entire hero container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <GravityStarsBackground
          className="absolute inset-0 text-tertiary/55 dark:text-light/75"
          starsCount={75}
          starsSize={2}
          starsOpacity={0.75}
          glowIntensity={12}
          movementSpeed={0.3}
          mouseInfluence={100}
          gravityStrength={75}
        />
      </div>

      {/* Hero typographic centerpiece with clearance for fixed Navbar */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-24 text-center sm:px-6 sm:pt-28">
        <p className="inline-flex items-center rounded-full border border-border bg-surface/85 px-4 py-1.5 text-xs font-medium text-fg-muted">
          {pick(
            `ScaleMind Showcase · ${items.length} Slot Pratinjau Interaktif`,
            `ScaleMind Showcase · ${items.length} Interactive Preview Slots`
          )}
        </p>

        <h1
          id="home-hero-heading"
          className="mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.04em] text-fg sm:text-6xl lg:text-[4.5rem]"
        >
          {pick('Tarik Perhatian Audiens', 'Engage Audiences')}
          <br />
          {pick('dengan Visual Tajam', 'with Sharp Visuals')}
        </h1>

        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
          {pick(
            'Bangun reel singkat dan cerita visual berdampak tinggi yang dirancang menjaga fokus di tampilan gelap maupun terang sejak frame pertama.',
            'Build high-impact short-form reels and visual stories tuned to hold focus across dark and light surfaces from the very first frame.'
          )}
        </p>
      </div>

      {/* Bottom fanned showcase deck + centered focal CTA */}
      <div
        id="showcase-deck"
        className="relative z-10 mt-2 w-full sm:mt-0"
      >
        {/* Top atmospheric fade merging the deck into --theme-bg */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-bg via-bg/85 to-transparent sm:h-32"
        />

        {/* Centered floating focal CTA (mirrors reference position over center card) */}
        <div className="pointer-events-none absolute inset-x-0 top-12 z-30 flex justify-center px-4 sm:top-16 lg:top-20">
          <button
            type="button"
            disabled={status !== 'ready' || items.length === 0}
            onClick={(event) => handleOpenModal(featuredIndex, event.currentTarget)}
            className="pointer-events-auto inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-accent-fg shadow-[0_12px_32px_rgba(4,33,207,0.38)] transition-all duration-150 hover:bg-accent-hover hover:shadow-[0_16px_38px_rgba(4,33,207,0.48)] active:scale-[0.98] disabled:opacity-50 sm:min-h-[52px] sm:px-10 sm:text-base"
          >
            {pick('Buka Showcase Reel', 'Open Showcase Reel')}
          </button>
        </div>

        {/* Showcase states: loading, error, empty, ready */}
        {status === 'loading' ? (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-28 pb-10 sm:grid-cols-4 lg:grid-cols-7"
          >
            <span className="sr-only">
              {pick('Memuat showcase reel...', 'Loading showcase reels...')}
            </span>
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[3/4] animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="relative z-30 mx-auto my-28 max-w-md rounded-2xl border border-border bg-surface p-6 text-center">
            <p className="text-sm font-semibold text-fg">
              {errorMessage ??
                pick('Gagal memuat showcase reel.', 'Could not load showcase reels.')}
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              {pick(
                'Periksa sumber media Anda lalu coba muat ulang showcase.',
                'Check your media source and try loading the showcase again.'
              )}
            </p>
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
              >
                {pick('Muat Ulang Showcase', 'Retry Showcase')}
              </button>
            ) : null}
          </div>
        ) : items.length === 0 ? (
          <div className="relative z-30 mx-auto my-28 max-w-md rounded-2xl border border-border bg-surface p-6 text-center">
            <p className="text-sm font-semibold text-fg">
              {pick('Belum ada showcase reel yang ditambahkan.', 'No showcase reels added yet.')}
            </p>
            <p className="mt-1 text-xs text-fg-muted">
              {pick(
                'Tambahkan entri ke src/features/home/data/showcaseItems.js untuk mengisi dek pratinjau.',
                'Add entries to src/features/home/data/showcaseItems.js to populate the fanned showcase deck.'
              )}
            </p>
          </div>
        ) : (
          <div
            ref={marqueeViewportRef}
            className="reel-marquee-viewport relative w-full overflow-hidden pt-8 pb-6 sm:pt-10 lg:pt-12"
          >
            <div
              className="reel-marquee-track"
              data-paused={activeIndex !== null || !isMarqueeInView ? 'true' : 'false'}
            >
              {[0, 1].map((copyIndex) => (
                <div
                  key={copyIndex}
                  aria-hidden={copyIndex === 1 ? 'true' : undefined}
                  className="flex shrink-0 items-center gap-3.5 pr-3.5 pt-6 pb-8 sm:gap-4 sm:pr-4"
                >
                  {items.map((item, index) => {
                    const itemTitle = localize(item.title);
                    const itemCategory = localize(item.category);
                    return (
                      <button
                        key={`${copyIndex}-${item.id}`}
                        type="button"
                        tabIndex={copyIndex === 1 ? -1 : 0}
                        onClick={(event) => handleOpenModal(index, event.currentTarget)}
                        aria-label={pick(
                          `Lihat ${itemTitle} (${itemCategory})`,
                          `Inspect ${itemTitle} (${itemCategory})`
                        )}
                        className={`group relative aspect-[3/4] w-[190px] shrink-0 overflow-hidden rounded-2xl border border-border bg-surface text-left transition-transform duration-200 ease-out hover:z-20 hover:-translate-y-2 focus-visible:z-20 sm:w-[215px] md:w-[230px] lg:w-[245px] xl:w-[260px] ${item.rotationClass}`}
                      >
                        {item.imageSrc ? (
                          <img
                            src={item.imageSrc}
                            alt={itemTitle}
                            width={300}
                            height={420}
                            fetchPriority={copyIndex === 0 && item.featured ? 'high' : 'auto'}
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="size-full transition-transform duration-300 group-hover:scale-[1.03]">
                            <ShowcaseCardArt
                              variant={item.artVariant}
                              title={itemTitle}
                              slot={item.slot}
                            />
                          </div>
                        )}

                        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent px-3 pt-8 pb-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <span className="block truncate text-xs font-semibold text-light">
                            {itemTitle}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom atmospheric fade grounding the cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-bg via-bg/70 to-transparent sm:h-20"
        />
      </div>

      <ShowcaseModal
        items={items}
        activeIndex={activeIndex}
        onClose={handleCloseModal}
        onSelectIndex={setActiveIndex}
      />
    </section>
  );
}
