import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui';
import { ThemeToggle } from '@/components/shared';

const NAV_LINKS = [
  { label: 'Layanan', href: '#services' },
  { label: 'Alur Kerja', href: '#workflow-steps' },
  { label: 'Tim', href: '#our-team' },
  { label: 'Harga', href: '#pricing' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        window.requestAnimationFrame(() => {
          menuButtonRef.current?.focus();
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto rounded-2xl border transition-all duration-300 ease-out motion-reduce:transition-none ${
          scrolled || mobileOpen
            ? 'liquid-glass max-w-5xl px-4 py-2 sm:px-5'
            : 'max-w-7xl border-transparent bg-transparent px-2 py-2 sm:px-4'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand wordmark */}
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="inline-flex min-h-11 items-center font-display text-lg font-extrabold tracking-tight text-fg transition-opacity hover:opacity-80"
          >
            ScaleMind
          </a>

          {/* Desktop navigation + icon-only ThemeToggle + Contact link */}
          <div className="hidden items-center gap-1 md:flex">
            <nav
              aria-label="Navigasi utama"
              className="mr-3 flex items-center gap-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium text-fg-muted transition-colors hover:bg-bg/45 hover:text-fg"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle
                showLabel={false}
                className="liquid-glass min-w-11 rounded-xl border px-0"
              />
              <Button as="a" href="#contact" variant="primary" size="sm">
                Contact
              </Button>
            </div>
          </div>

          {/* Mobile utility controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle
              showLabel={false}
              className="liquid-glass min-w-11 rounded-xl border px-0"
            />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
              }
              className="liquid-glass inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border text-fg transition-colors active:scale-95"
            >
              <svg
                viewBox="0 0 20 20"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                {mobileOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
                ) : (
                  <path d="M3.5 6h13M3.5 10h13M3.5 14h13" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown panel */}
        {mobileOpen ? (
          <nav
            id="mobile-nav-menu"
            aria-label="Menu navigasi mobile"
            className="mt-3 border-t border-border pt-3 pb-2 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-fg transition-colors hover:bg-bg/50"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 border-t border-border pt-3">
                <Button
                  as="a"
                  href="#contact"
                  variant="primary"
                  size="md"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Contact
                </Button>
              </div>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
