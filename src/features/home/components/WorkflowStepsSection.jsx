import { useEffect, useRef, useState } from 'react';
import { GravityStarsBackground } from '@/components/animate-ui/backgrounds/gravity-stars';
import { useLanguage } from '@/i18n';
import { WORKFLOW_STEPS } from '../data/workflowSteps';
import { WorkflowStepIllustration } from './WorkflowStepIllustration';

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function stageProgress(progress, start, end) {
  if (end <= start) return progress >= end ? 1 : 0;
  const clamped = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return easeOutCubic(clamped);
}

function SnakeConnector({ direction = 'left-to-right', connectorRef, reducedMotion = false }) {
  const isLeftToRight = direction === 'left-to-right';
  const d = isLeftToRight
    ? 'M 250,0 C 250,68 750,52 750,120'
    : 'M 750,0 C 750,68 250,52 250,120';
  const startX = isLeftToRight ? 250 : 750;
  const endX = isLeftToRight ? 750 : 250;
  const initialOffset = reducedMotion ? '0' : '100';

  return (
    <div
      ref={connectorRef}
      aria-hidden="true"
      className="pointer-events-none relative hidden h-24 w-full lg:block"
    >
      <svg
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        className="size-full overflow-visible"
      >
        {/* Base dashed guide rail */}
        <path
          d={d}
          fill="none"
          stroke="var(--theme-fg)"
          strokeOpacity="0.18"
          strokeWidth="2.5"
          strokeDasharray="6 8"
        />
        {/* Soft indigo outer glow trail */}
        <path
          data-role="snake-trail"
          d={d}
          fill="none"
          stroke="#100382"
          strokeWidth="10"
          strokeOpacity="0.3"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100 105"
          strokeDashoffset={initialOffset}
        />
        {/* Active scroll-drawn cobalt snake spine */}
        <path
          data-role="snake-spine"
          d={d}
          fill="none"
          stroke="#0421CF"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100 105"
          strokeDashoffset={initialOffset}
        />
        {/* Start & end anchor dots */}
        <circle
          data-role="snake-start"
          cx={startX}
          cy="2"
          r="5"
          fill={reducedMotion ? '#0421CF' : 'var(--theme-surface-elevated)'}
          stroke="var(--theme-fg)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <circle
          data-role="snake-end"
          cx={endX}
          cy="118"
          r="5"
          fill={reducedMotion ? '#0421CF' : 'var(--theme-surface-elevated)'}
          stroke="var(--theme-fg)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function WorkflowStepsSection({
  steps = WORKFLOW_STEPS,
  status = 'ready',
  errorMessage,
  onRetry,
}) {
  const { pick, localize } = useLanguage();
  const sectionRef = useRef(null);
  const portalRef = useRef(null);
  const snakeRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const waveClipPathRef = useRef(null);
  const waveFillPathRef = useRef(null);
  const waveRidgeRefs = useRef([]);
  const stageContentRef = useRef(null);
  const stepRowRefs = useRef([]);
  const stepCardRefs = useRef([]);
  const connectorRefs = useRef([]);

  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    let rafId = 0;
    let currentWave = 0;
    let targetWave = 0;
    let currentSnake = 0;
    let targetSnake = 0;
    const connectorCount = Math.max(0, steps.length - 1);
    const currentConnectors = new Array(connectorCount).fill(0);
    const targetConnectors = new Array(connectorCount).fill(0);
    let isNearViewport = false;
    const total = steps.length;

    const applyWave = (progress) => {
      const waveSweep = easeInOutSine(Math.min(1, progress / 0.78));
      const archBoost = Math.sin(waveSweep * Math.PI);
      const edgeY = 1090 - waveSweep * 1340;
      const peakY = edgeY - archBoost * 680 - 110 * (1 - waveSweep);

      const waveRidgePath = `M -80,${edgeY.toFixed(1)} C 230,${edgeY.toFixed(1)} 335,${peakY.toFixed(1)} 500,${peakY.toFixed(1)} C 665,${peakY.toFixed(1)} 770,${edgeY.toFixed(1)} 1080,${edgeY.toFixed(1)}`;
      const waveFillPath = `${waveRidgePath} L 1080,1220 L -80,1220 Z`;
      const edgeNorm = (edgeY / 1000).toFixed(4);
      const peakNorm = (peakY / 1000).toFixed(4);
      const waveClipPath = `M -0.08,${edgeNorm} C 0.23,${edgeNorm} 0.335,${peakNorm} 0.5,${peakNorm} C 0.665,${peakNorm} 0.77,${edgeNorm} 1.08,${edgeNorm} L 1.08,1.25 L -0.08,1.25 Z`;

      waveClipPathRef.current?.setAttribute('d', waveClipPath);
      waveFillPathRef.current?.setAttribute('d', waveFillPath);
      for (let i = 0; i < waveRidgeRefs.current.length; i += 1) {
        waveRidgeRefs.current[i]?.setAttribute('d', waveRidgePath);
      }

      if (stageContentRef.current) {
        stageContentRef.current.style.opacity = String(
          stageProgress(progress, 0.38, 0.72)
        );
      }
    };

    const applySnake = (progress) => {
      for (let index = 0; index < total; index += 1) {
        const stepStart = (index / total) * 0.72;
        const stepEnd = Math.min(1, stepStart + 0.32);
        const stepStage = stageProgress(progress, stepStart, stepEnd);

        const rowEl = stepRowRefs.current[index];
        if (rowEl) {
          rowEl.style.opacity = String(0.25 + stepStage * 0.75);
          rowEl.style.transform = `translate3d(0, ${((1 - stepStage) * 26).toFixed(1)}px, 0)`;
        }

        const cardEl = stepCardRefs.current[index];
        if (cardEl) {
          const isLit = stepStage > 0.35;
          cardEl.classList.toggle('liquid-glass-accent', isLit);
          cardEl.classList.toggle('liquid-glass', !isLit);
        }

        if (index < connectorCount) {
          const connectorEl = connectorRefs.current[index];
          if (connectorEl) {
            const clamped = Math.max(0, Math.min(1, currentConnectors[index]));
            const dashOffset = ((1 - clamped) * 100).toFixed(2);
            const spine = connectorEl.querySelector('[data-role="snake-spine"]');
            const trail = connectorEl.querySelector('[data-role="snake-trail"]');
            const startDot = connectorEl.querySelector('[data-role="snake-start"]');
            const endDot = connectorEl.querySelector('[data-role="snake-end"]');
            spine?.setAttribute('stroke-dashoffset', dashOffset);
            trail?.setAttribute('stroke-dashoffset', dashOffset);
            startDot?.setAttribute(
              'fill',
              clamped > 0.02 ? '#0421CF' : 'var(--theme-surface-elevated)'
            );
            endDot?.setAttribute(
              'fill',
              clamped > 0.96 ? '#0421CF' : 'var(--theme-surface-elevated)'
            );
          }
        }
      }
    };

    const computeTargets = () => {
      const vh = Math.max(1, window.innerHeight);

      const portal = portalRef.current;
      if (portal) {
        const rect = portal.getBoundingClientRect();
        const leadIn = vh * 0.45;
        const travel = Math.max(1, portal.offsetHeight - vh + leadIn);
        targetWave = Math.max(0, Math.min(1, (leadIn - rect.top) / travel));
      }

      const snake = snakeRef.current;
      if (snake) {
        const rect = snake.getBoundingClientRect();
        const startOffset = vh * 0.78;
        const span = Math.max(1, rect.height - vh * 0.15);
        const raw = (startOffset - rect.top) / span;
        targetSnake = Math.max(0, Math.min(1, raw));
      }

      const drawStartY = vh * 0.8;
      const drawEndY = vh * 0.32;
      const drawRange = Math.max(1, drawStartY - drawEndY);
      for (let index = 0; index < connectorCount; index += 1) {
        const connectorEl = connectorRefs.current[index];
        if (!connectorEl) continue;
        const rect = connectorEl.getBoundingClientRect();
        const raw = (drawStartY - rect.top) / drawRange;
        targetConnectors[index] = Math.max(0, Math.min(1, raw));
      }
    };

    const tick = () => {
      const waveDiff = targetWave - currentWave;
      const snakeDiff = targetSnake - currentSnake;
      let maxConnectorDiff = 0;

      for (let i = 0; i < connectorCount; i += 1) {
        const diff = targetConnectors[i] - currentConnectors[i];
        if (Math.abs(diff) > maxConnectorDiff) {
          maxConnectorDiff = Math.abs(diff);
        }
      }

      if (
        Math.abs(waveDiff) < 0.002 &&
        Math.abs(snakeDiff) < 0.002 &&
        maxConnectorDiff < 0.002
      ) {
        currentWave = targetWave;
        currentSnake = targetSnake;
        for (let i = 0; i < connectorCount; i += 1) {
          currentConnectors[i] = targetConnectors[i];
        }
        applyWave(currentWave);
        applySnake(currentSnake);
        rafId = 0;
        return;
      }

      currentWave += waveDiff * 0.16;
      currentSnake += snakeDiff * 0.14;
      for (let i = 0; i < connectorCount; i += 1) {
        currentConnectors[i] += (targetConnectors[i] - currentConnectors[i]) * 0.18;
      }
      applyWave(currentWave);
      applySnake(currentSnake);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      if (!isNearViewport) return;
      computeTargets();
      let hasConnectorDiff = false;
      for (let i = 0; i < connectorCount; i += 1) {
        if (Math.abs(targetConnectors[i] - currentConnectors[i]) > 0.001) {
          hasConnectorDiff = true;
          break;
        }
      }
      if (
        (Math.abs(targetWave - currentWave) > 0.001 ||
          Math.abs(targetSnake - currentSnake) > 0.001 ||
          hasConnectorDiff) &&
        !rafId
      ) {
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
      { rootMargin: '300px 0px' }
    );
    observer.observe(section);

    computeTargets();
    currentWave = targetWave;
    currentSnake = targetSnake;
    for (let i = 0; i < connectorCount; i += 1) {
      currentConnectors[i] = targetConnectors[i];
    }
    applyWave(currentWave);
    applySnake(currentSnake);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReducedMotion, steps.length, status]);

  const scrollToMobileStep = (index) => {
    const clampedIndex = Math.max(0, Math.min(steps.length - 1, index));
    setMobileActiveIndex(clampedIndex);
    const track = mobileTrackRef.current;
    const card = track?.children?.[clampedIndex];
    if (track && card) {
      const targetLeft =
        card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleMobileTrackScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || steps.length === 0) return;
    const centerX = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < track.children.length; i += 1) {
      const child = track.children[i];
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(childCenter - centerX);
      if (dist < closestDistance) {
        closestDistance = dist;
        closestIndex = i;
      }
    }
    setMobileActiveIndex(closestIndex);
  };

  const initialRidgePath = 'M -80,1090 C 230,1090 335,980 500,980 C 665,980 770,1090 1080,1090';
  const initialFillPath = `${initialRidgePath} L 1080,1220 L -80,1220 Z`;
  const initialClipPath = 'M -0.08,1.09 C 0.23,1.09 0.335,0.98 0.5,0.98 C 0.665,0.98 0.77,1.09 1.08,1.09 L 1.08,1.25 L -0.08,1.25 Z';

  return (
    <section
      ref={sectionRef}
      id="workflow-steps"
      aria-labelledby="workflow-steps-heading"
      className="relative z-30 bg-bg text-fg"
    >
      {/* Full-viewport sticky wave reveal portal adapting to both Light & Dark theme */}
      {!prefersReducedMotion ? (
        <div ref={portalRef} className="relative h-[145vh] w-full">
          <div className="sticky top-0 h-svh w-full overflow-hidden bg-bg">
            {/* 1. Theme-adaptive wave body + synchronized clipPath definition */}
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 size-full"
            >
              <defs>
                <clipPath id="workflow-wave-clip" clipPathUnits="objectBoundingBox">
                  <path ref={waveClipPathRef} d={initialClipPath} />
                </clipPath>
                <linearGradient id="workflow-wave-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--theme-wave-crown)" />
                  <stop offset="22%" stopColor="var(--theme-bg)" />
                  <stop offset="100%" stopColor="var(--theme-bg)" />
                </linearGradient>
              </defs>
              <path ref={waveFillPathRef} d={initialFillPath} fill="url(#workflow-wave-fill)" />
            </svg>

            {/* 2. GravityStarsBackground clipped live inside the rising wave (indigo on light, stone on dark) */}
            <div
              aria-hidden="true"
              style={{
                clipPath: 'url(#workflow-wave-clip)',
                WebkitClipPath: 'url(#workflow-wave-clip)',
              }}
              className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
            >
              <GravityStarsBackground
                className="absolute inset-0 text-tertiary/60 dark:text-light/80"
                starsCount={60}
                starsSize={2}
                starsOpacity={0.78}
                glowIntensity={14}
                movementSpeed={0.28}
                mouseInfluence={105}
                gravityStrength={75}
              />
            </div>

            {/* 3. Velvety feathered blue/indigo glow ridge using GPU-composited CSS blur */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_100%)]"
            >
              {/* Wide indigo ambient halo */}
              <svg
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full overflow-visible blur-[32px] will-change-transform"
              >
                <path
                  ref={(el) => {
                    waveRidgeRefs.current[0] = el;
                  }}
                  d={initialRidgePath}
                  fill="none"
                  stroke="#100382"
                  strokeWidth="126"
                  opacity="0.62"
                />
              </svg>

              {/* Mid cobalt feathered ridge */}
              <svg
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full overflow-visible blur-[16px] will-change-transform"
              >
                <path
                  ref={(el) => {
                    waveRidgeRefs.current[1] = el;
                  }}
                  d={initialRidgePath}
                  fill="none"
                  stroke="#0421CF"
                  strokeWidth="48"
                  opacity="0.88"
                />
              </svg>

              {/* Soft bright core highlight */}
              <svg
                viewBox="0 0 1000 1000"
                preserveAspectRatio="none"
                className="absolute inset-0 size-full overflow-visible blur-[6px] will-change-transform"
              >
                <path
                  ref={(el) => {
                    waveRidgeRefs.current[2] = el;
                  }}
                  d={initialRidgePath}
                  fill="none"
                  stroke="#5A74FF"
                  strokeWidth="14"
                  opacity="0.65"
                />
              </svg>
            </div>
          </div>
        </div>
      ) : null}

      {/* Normal-flow theme-adaptive stage pulled up tightly behind the wave crest */}
      <div
        className={`relative isolate z-20 overflow-x-clip px-4 pb-24 text-fg sm:px-8 sm:pb-28 ${prefersReducedMotion
          ? 'border-t border-border bg-bg pt-16'
          : 'workflow-stage-fade -mt-[78vh] pt-4 sm:-mt-[82vh] sm:pt-6'
          }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_200px,black_380px,black_100%)]"
        >
          <GravityStarsBackground
            className="absolute inset-0 text-tertiary/55 dark:text-light/75"
            starsCount={60}
            starsSize={2}
            starsOpacity={0.72}
            glowIntensity={14}
            movementSpeed={0.28}
            mouseInfluence={105}
            gravityStrength={75}
          />
        </div>

        <div
          ref={stageContentRef}
          className="relative z-10 mx-auto max-w-6xl will-change-[opacity]"
        >
          {/* Natural-scroll heading closely coupled directly above Step 01 */}
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="workflow-steps-heading"
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-fg sm:text-5xl lg:text-6xl"
            >
              {pick('Alur Kerja Terukur', 'Measured Workflow')}
              <span className="mt-1.5 block text-3xl font-bold text-fg-muted sm:text-4xl lg:text-5xl">
                {pick('dari ide ke rilis', 'from idea to launch')}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
              {pick(
                'Empat tahap kerja transparan mulai dari diskusi kebutuhan hingga serah terima dan dukungan garansi layanan.',
                'Four transparent stages from initial discovery through final handover and post-launch warranty support.'
              )}
            </p>
          </div>

          {/* UI States: loading, error, empty, ready */}
          {status === 'loading' ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-14 space-y-6"
            >
              <span className="sr-only">
                {pick('Memuat langkah pengerjaan...', 'Loading workflow steps...')}
              </span>
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="grid gap-6 rounded-3xl border border-border bg-surface/90 p-5 lg:grid-cols-2"
                >
                  <div className="h-44 animate-pulse rounded-2xl bg-surface-elevated" />
                  <div className="aspect-[16/9] animate-pulse rounded-2xl bg-surface-elevated" />
                </div>
              ))}
            </div>
          ) : status === 'error' ? (
            <div className="mx-auto mt-14 max-w-md rounded-3xl border border-border bg-surface/90 p-8 text-center">
              <p className="text-sm font-semibold text-fg">
                {errorMessage ??
                  pick('Gagal memuat tahapan kerja.', 'Failed to load workflow steps.')}
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                {pick(
                  'Periksa sumber data langkah kerja lalu coba muat ulang.',
                  'Check your workflow data source and try again.'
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
          ) : steps.length === 0 ? (
            <div className="mx-auto mt-14 max-w-md rounded-3xl border border-dashed border-border bg-surface/90 p-8 text-center">
              <p className="text-sm font-semibold text-fg">
                {pick(
                  'Belum ada langkah layanan yang ditambahkan.',
                  'No workflow steps added yet.'
                )}
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                {pick(
                  'Tambahkan data pada src/features/home/data/workflowSteps.js untuk menampilkan tahapan di sini.',
                  'Add entries to src/features/home/data/workflowSteps.js to display workflow stages here.'
                )}
              </p>
            </div>
          ) : (
            /* Responsive steps: Mobile horizontal track (< lg), Desktop vertical serpentine snake (lg+) */
            <div ref={snakeRef} className="relative mt-10 sm:mt-12">
              {/* Mobile & tablet horizontal step rail + swipeable horizontal cards */}
              <div className="lg:hidden">
                <div className="relative mx-auto mb-6 max-w-md px-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-7 left-7 h-0.5 -translate-y-1/2 bg-border"
                  >
                    <div
                      style={{
                        transform: `scaleX(${steps.length > 1
                          ? (mobileActiveIndex / (steps.length - 1)).toFixed(4)
                          : 1
                          })`,
                      }}
                      className="h-full w-full origin-left bg-accent transition-transform duration-300 ease-out"
                    />
                  </div>

                  <div
                    role="group"
                    aria-label={pick('Navigasi langkah horizontal', 'Horizontal step navigation')}
                    className="relative z-10 flex items-center justify-between"
                  >
                    {steps.map((step, index) => {
                      const isReached = index <= mobileActiveIndex;
                      const isCurrent = index === mobileActiveIndex;
                      const stepTitle = localize(step.title);
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => scrollToMobileStep(index)}
                          aria-label={pick(
                            `Lihat langkah ${step.number}: ${stepTitle}`,
                            `View step ${step.number}: ${stepTitle}`
                          )}
                          aria-pressed={isCurrent}
                          aria-current={isCurrent ? 'step' : undefined}
                          className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border text-xs font-extrabold transition-colors duration-200 ${isCurrent
                            ? 'border-secondary bg-accent text-accent-fg shadow-[0_0_20px_rgba(4,33,207,0.35)]'
                            : isReached
                              ? 'border-secondary/60 bg-surface-elevated text-fg'
                              : 'border-border bg-surface text-fg-muted'
                            }`}
                        >
                          {step.number}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ol
                  ref={mobileTrackRef}
                  onScroll={handleMobileTrackScroll}
                  className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8"
                >
                  {steps.map((step, index) => {
                    const isCurrent = index === mobileActiveIndex;
                    const stepTitle = localize(step.title);
                    const stepSummary = localize(step.summary);
                    const stepCaption = localize(step.caption);
                    return (
                      <li
                        key={step.id}
                        className="w-[84vw] max-w-[360px] shrink-0 snap-center"
                      >
                        <article
                          className={`flex h-full flex-col overflow-hidden rounded-3xl border transition-colors duration-300 ${isCurrent ? 'liquid-glass-accent' : 'liquid-glass'
                            }`}
                        >
                          <div className="p-2.5 pb-0">
                            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface-elevated">
                              {step.imageSrc ? (
                                <img
                                  src={step.imageSrc}
                                  alt={pick(`Ilustrasi ${stepTitle}`, `${stepTitle} illustration`)}
                                  width={640}
                                  height={360}
                                  loading="lazy"
                                  className="size-full object-cover"
                                />
                              ) : (
                                <WorkflowStepIllustration
                                  variant={step.illustrationVariant}
                                  title={stepTitle}
                                />
                              )}
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-5">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-xl bg-accent px-2.5 text-xs font-extrabold text-accent-fg">
                                  {step.number}
                                </span>
                                <span className="text-xs font-semibold text-accent-text">
                                  {pick('Tahap', 'Step')} {step.number} / {String(steps.length).padStart(2, '0')}
                                </span>
                              </div>

                              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-fg">
                                {stepTitle}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                                {stepSummary}
                              </p>
                            </div>

                            <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-accent-text">
                              {stepCaption}
                            </p>
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ol>

                {/* Accessible button alternative to horizontal swipe on mobile */}
                <div className="mt-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={mobileActiveIndex === 0}
                    onClick={() => scrollToMobileStep(mobileActiveIndex - 1)}
                    className="inline-flex min-h-11 items-center rounded-xl border border-border bg-surface px-4 text-xs font-semibold text-fg transition-colors hover:bg-surface-elevated disabled:opacity-40"
                  >
                    {pick('Sebelumnya', 'Previous')}
                  </button>
                  <span className="text-xs font-medium text-fg-muted">
                    {pick('Geser atau pilih langkah', 'Swipe or select a step')}
                  </span>
                  <button
                    type="button"
                    disabled={mobileActiveIndex >= steps.length - 1}
                    onClick={() => scrollToMobileStep(mobileActiveIndex + 1)}
                    className="inline-flex min-h-11 items-center rounded-xl bg-accent px-4 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-40"
                  >
                    {pick('Berikutnya', 'Next')}
                  </button>
                </div>
              </div>

              {/* Laptop & desktop vertical serpentine snake path (lg+) */}
              <ol className="hidden lg:block">
                {steps.map((step, index) => {
                  const isEven = index % 2 === 1;
                  const total = steps.length;
                  const stepTitle = localize(step.title);
                  const stepSummary = localize(step.summary);
                  const stepCaption = localize(step.caption);

                  return (
                    <li key={step.id} className="relative">
                      <div
                        ref={(el) => {
                          stepRowRefs.current[index] = el;
                        }}
                        className="grid items-center gap-10 will-change-transform lg:grid-cols-2"
                      >
                        {/* Step text container (alternates Left on 01/03, Right on 02/04) */}
                        <div
                          ref={(el) => {
                            stepCardRefs.current[index] = el;
                          }}
                          className={`rounded-3xl border p-7 transition-colors duration-300 ${prefersReducedMotion ? 'liquid-glass-accent' : 'liquid-glass'
                            } ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl bg-accent px-3 text-xs font-extrabold text-accent-fg">
                              {step.number}
                            </span>
                            <span className="text-xs font-semibold text-accent-text">
                              {pick('Tahap', 'Step')} {step.number} / {String(total).padStart(2, '0')}
                            </span>
                          </div>

                          <h3 className="mt-5 font-display text-[1.65rem] font-bold tracking-[-0.02em] text-fg">
                            {stepTitle}
                          </h3>

                          <p className="mt-3 text-base leading-relaxed text-fg-muted">
                            {stepSummary}
                          </p>

                          <p className="mt-4 border-t border-border pt-3.5 text-xs font-medium text-accent-text">
                            {stepCaption}
                          </p>
                        </div>

                        {/* Step illustration container (opposite side of snake bend) */}
                        <div
                          className={`liquid-glass overflow-hidden rounded-3xl border p-2.5 ${isEven ? 'lg:order-1' : 'lg:order-2'
                            }`}
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface-elevated">
                            {step.imageSrc ? (
                              <img
                                src={step.imageSrc}
                                alt={pick(`Ilustrasi ${stepTitle}`, `${stepTitle} illustration`)}
                                width={640}
                                height={360}
                                loading="lazy"
                                className="size-full object-cover"
                              />
                            ) : (
                              <WorkflowStepIllustration
                                variant={step.illustrationVariant}
                                title={stepTitle}
                              />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Desktop S-curve snake connector weaving vertically to the next step */}
                      {index < steps.length - 1 ? (
                        <SnakeConnector
                          direction={isEven ? 'right-to-left' : 'left-to-right'}
                          reducedMotion={prefersReducedMotion}
                          connectorRef={(el) => {
                            connectorRefs.current[index] = el;
                          }}
                        />
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
