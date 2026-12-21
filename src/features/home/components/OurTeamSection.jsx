import { useEffect, useRef, useState } from 'react';
import { TEAM_MEMBERS } from '../data/teamMembers';
import { TeamMemberCard } from './TeamMemberCard';

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function OurTeamSection({
  children,
  members = TEAM_MEMBERS,
  status = 'ready',
  errorMessage = 'Gagal memuat container tim.',
  onRetry,
}) {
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

  return (
    <section
      id="our-team"
      aria-labelledby="our-team-heading"
      className="relative z-30 overflow-x-clip bg-primary dark:bg-light"
    >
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
          className="bg-bg text-fg shadow-[0_-24px_64px_rgba(8,8,8,0.34)] will-change-transform dark:shadow-[0_-24px_64px_rgba(0,0,0,0.75)]"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-accent-text uppercase">
                OUR TEAM
              </p>
              <h2
                id="our-team-heading"
                className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-fg sm:text-5xl"
              >
                Tim di Balik ScaleMind
              </h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
                Arahkan kursor pada kartu anggota tim untuk menampilkan panel aksi,
                atau ganti slot placeholder dengan foto dan profil asli tim Anda.
              </p>
            </div>

            <div className="mt-14 sm:mt-16">
              {status === 'loading' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="grid gap-7 md:grid-cols-3"
                >
                  <span className="sr-only">Memuat container tim...</span>
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="min-h-[340px] animate-pulse rounded-2xl border border-border bg-surface-elevated"
                    />
                  ))}
                </div>
              ) : status === 'error' ? (
                <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-8 text-center">
                  <p className="text-sm font-semibold text-fg">{errorMessage}</p>
                  <p className="mt-1 text-xs text-fg-muted">
                    Periksa data anggota tim lalu coba muat ulang.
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
              ) : children ? (
                <div>{children}</div>
              ) : members.length === 0 ? (
                <div className="mx-auto max-w-md rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
                  <p className="text-sm font-semibold text-fg">
                    Belum ada profil anggota tim yang ditambahkan.
                  </p>
                  <p className="mt-1 text-xs text-fg-muted">
                    Tambahkan data anggota tim di src/features/home/data/teamMembers.js.
                  </p>
                </div>
              ) : (
                <div className="grid gap-7 md:grid-cols-3">
                  {members.map((member) => (
                    <TeamMemberCard key={member.id} member={member} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
