import { useEffect, useId, useState } from 'react';
import { LoadingProgress, ScaleMindLogo } from '@/components/ui';
import { useLanguage } from '@/i18n';

const MIN_DURATION_MS = 2650;
const REDUCED_DURATION_MS = 450;
const EXIT_DURATION_MS = 480;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function InitialLoader({ onComplete }) {
  const { pick } = useLanguage();
  const rawId = useId();
  const safeId = rawId.replace(/:/g, '');
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let pageLoaded = document.readyState === 'complete';
    const handleWindowLoad = () => {
      pageLoaded = true;
    };
    if (!pageLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true });
    }

    const duration = prefersReducedMotion
      ? REDUCED_DURATION_MS
      : MIN_DURATION_MS;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimerId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(linear);
      const maxAllowed = pageLoaded ? 100 : 96;
      const nextProgress = Math.min(maxAllowed, Math.round(eased * 100));

      setProgress(nextProgress);

      if (linear >= 1 && pageLoaded) {
        setProgress(100);
        setPhase('exiting');
        exitTimerId = window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setPhase('done');
          onComplete?.();
        }, EXIT_DURATION_MS);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (exitTimerId) window.clearTimeout(exitTimerId);
      window.removeEventListener('load', handleWindowLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReducedMotion, onComplete]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';
  const topArcGradId = `loader-arc-top-${safeId}`;
  const bottomArcGradId = `loader-arc-bottom-${safeId}`;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-bg px-6 text-fg transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-opacity ${
        isExiting
          ? 'pointer-events-none scale-[1.03] opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle centered cobalt atmospheric wash */}
      <div
        aria-hidden="true"
        className="loader-aura-bloom trust-center-gradient pointer-events-none absolute inset-0"
      />

      {/* Centerpiece liquid-glass orb -> squircle morph + chromatic rim sweep + floating logo */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex size-44 items-center justify-center sm:size-48">
          {/* Outer diffused glass halo */}
          <div
            aria-hidden="true"
            className="loader-halo-shell pointer-events-none absolute inset-1 rounded-[30%] border border-white/55 bg-white/20 shadow-[0_24px_64px_rgba(4,33,207,0.12)] dark:border-white/12 dark:bg-white/[0.03] dark:shadow-[0_28px_72px_rgba(4,33,207,0.28)]"
          />

          {/* Morphing liquid-glass squircle lens (circle -> squircle -> dissolves) */}
          <div
            aria-hidden="true"
            className="loader-glass-shell pointer-events-none absolute inset-4 flex items-center justify-center overflow-hidden border border-white/80 bg-white/45 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),inset_0_-6px_18px_rgba(4,33,207,0.14),0_20px_50px_rgba(8,8,8,0.08)] backdrop-blur-md dark:border-white/20 dark:bg-white/[0.07] dark:shadow-[inset_0_1px_2px_rgba(255,255,255,0.28),inset_0_-6px_22px_rgba(4,33,207,0.32),0_22px_56px_rgba(0,0,0,0.65)]"
          >
            {/* Clipped magnified logo echo creating edge refraction inside the morphing orb/squircle */}
            <div className="loader-lens-echo flex size-36 items-center justify-center sm:size-40">
              <ScaleMindLogo title="" className="size-full" />
            </div>

            {/* Internal chromatic blue refraction sweep */}
            <div className="loader-refract-sweep absolute -inset-6 bg-[conic-gradient(from_210deg_at_50%_50%,transparent_0deg,rgba(4,33,207,0.55)_65deg,rgba(56,189,248,0.75)_110deg,transparent_165deg,rgba(16,3,130,0.45)_245deg,rgba(56,189,248,0.7)_295deg,transparent_360deg)] blur-md" />

            {/* Top specular glass highlight */}
            <div className="absolute inset-x-4 top-1.5 h-8 rounded-full bg-gradient-to-b from-white/75 to-transparent dark:from-white/20" />
          </div>

          {/* Opposing luminous cyan-to-cobalt corner arcs along the squircle rim */}
          <svg
            viewBox="0 0 180 180"
            aria-hidden="true"
            className="loader-rim-arcs pointer-events-none absolute inset-2.5 size-[calc(100%-1.25rem)] overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient
                id={topArcGradId}
                x1="120"
                y1="14"
                x2="166"
                y2="68"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="35%" stopColor="#38BDF8" />
                <stop offset="75%" stopColor="#0421CF" />
                <stop offset="100%" stopColor="#0421CF" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id={bottomArcGradId}
                x1="14"
                y1="112"
                x2="68"
                y2="166"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0421CF" stopOpacity="0" />
                <stop offset="30%" stopColor="#0421CF" />
                <stop offset="72%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Top-right luminous edge filament */}
            <path
              d="M 114 14 H 134 C 154 14 166 26 166 46 V 66"
              stroke={`url(#${topArcGradId})`}
              strokeWidth="4.5"
              strokeLinecap="round"
              className="loader-arc-path drop-shadow-[0_0_8px_rgba(56,189,248,0.85)]"
            />

            {/* Bottom-left luminous edge filament */}
            <path
              d="M 66 166 H 46 C 26 166 14 154 14 134 V 114"
              stroke={`url(#${bottomArcGradId})`}
              strokeWidth="4.5"
              strokeLinecap="round"
              className="loader-arc-path drop-shadow-[0_0_8px_rgba(4,33,207,0.85)]"
            />
          </svg>

          {/* ScaleMind Logo performing magnified optical lens pull -> crisp final mark */}
          <div className="loader-logo-stage relative z-10 flex size-20 items-center justify-center sm:size-24">
            <ScaleMindLogo
              title="ScaleMind"
              className="size-full drop-shadow-[0_10px_26px_rgba(4,33,207,0.28)] dark:drop-shadow-[0_10px_30px_rgba(56,189,248,0.28)]"
            />
          </div>
        </div>

        {/* Brand wordmark + minimal loading progress bar */}
        <p className="mt-4 font-display text-sm font-extrabold tracking-[0.18em] text-fg uppercase">
          ScaleMind
        </p>

        <LoadingProgress
          value={progress}
          label={
            progress >= 100
              ? pick('Siap', 'Ready')
              : pick('Memuat', 'Loading')
          }
          className="mt-5"
        />
      </div>
    </div>
  );
}
