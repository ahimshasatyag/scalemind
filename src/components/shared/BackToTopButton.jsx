import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n';

export function BackToTopButton() {
  const { pick } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;
    let lastVisible = false;

    const updateVisibility = () => {
      rafId = 0;
      const nextVisible = window.scrollY > 320;
      if (nextVisible !== lastVisible) {
        lastVisible = nextVisible;
        setVisible(nextVisible);
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      aria-label={pick('Kembali ke atas', 'Back to top')}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`liquid-glass fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-full border text-fg transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-secondary/60 active:scale-95 motion-reduce:transition-none sm:right-7 sm:bottom-7 ${
        visible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-90 opacity-0'
      }`}
    >
      <svg
        viewBox="0 0 18 18"
        className="size-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <path
          d="M9 14V4M4.5 8.5L9 4l4.5 4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
