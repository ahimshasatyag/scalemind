import { useEffect, useRef, useState } from 'react';
import { LanguageSwitch, ThemeToggle } from '@/components/shared';
import { useLanguage } from '@/i18n';

const NAV_LINKS = [
  { labelId: 'Alur Kerja', labelEn: 'Workflow', href: '#workflow-steps' },
  { labelId: 'Layanan', labelEn: 'Services', href: '#services' },
  { labelId: 'Testimoni', labelEn: 'Testimonials', href: '#testimonials' },
  { labelId: 'Tim', labelEn: 'Team', href: '#our-team' },
  { labelId: 'Harga', labelEn: 'Pricing', href: '#pricing' },
  { labelId: 'Produk', labelEn: 'Products', href: '#other-products' },
  { labelId: 'Kontak', labelEn: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { isEn, pick } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;
    let lastScrolled = false;
    let lastActive = '';

    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const nextScrolled = scrollY > 24;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      const vh = window.innerHeight || 800;
      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;

      let nextActive = '';
      if (atBottom) {
        nextActive = '#contact';
      } else if (scrollY >= 120) {
        const triggerY = vh * 0.42;
        for (let i = 0; i < NAV_LINKS.length; i += 1) {
          const href = NAV_LINKS[i].href;
          const el = document.querySelector(href);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            nextActive = href;
          }
        }
      }

      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActiveHref(nextActive);
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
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

          {/* Desktop navigation + icon-only ThemeToggle + ID/EN LanguageSwitch */}
          <div className="hidden items-center gap-1 lg:flex">
            <nav
              aria-label={pick('Navigasi utama', 'Primary navigation')}
              className="mr-2 flex items-center gap-0.5 xl:gap-1"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex min-h-10 items-center rounded-xl px-3 text-sm transition-all duration-200 xl:px-3.5 ${
                      isActive
                        ? 'bg-accent font-semibold text-accent-fg shadow-[0_6px_18px_rgba(4,33,207,0.28)]'
                        : 'font-medium text-fg-muted hover:bg-fg/10 hover:text-fg dark:hover:bg-light/12'
                    }`}
                  >
                    {isEn ? link.labelEn : link.labelId}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle
                showLabel={false}
                className="liquid-glass min-w-11 rounded-xl border px-0"
              />
              <LanguageSwitch />
            </div>
          </div>

          {/* Mobile & tablet utility controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitch />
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
                mobileOpen
                  ? pick('Tutup menu navigasi', 'Close navigation menu')
                  : pick('Buka menu navigasi', 'Open navigation menu')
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

        {/* Mobile & tablet dropdown panel */}
        {mobileOpen ? (
          <nav
            id="mobile-nav-menu"
            aria-label={pick('Menu navigasi mobile', 'Mobile navigation menu')}
            className="mt-3 border-t border-border pt-3 pb-2 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-xl px-3.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-accent font-semibold text-accent-fg'
                        : 'font-medium text-fg hover:bg-fg/10 dark:hover:bg-light/12'
                    }`}
                  >
                    {isEn ? link.labelEn : link.labelId}
                  </a>
                );
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
