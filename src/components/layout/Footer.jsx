import smLogo from '@/assets/SM.png';
import { useLanguage } from '@/i18n';

const FOOTER_COLUMNS = [
  {
    id: 'services',
    heading: { id: 'Layanan', en: 'Services' },
    links: [
      { label: { id: 'Alur Kerja', en: 'Workflow' }, href: '#workflow-steps' },
      { label: { id: 'Layanan', en: 'Services' }, href: '#services' },
      { label: { id: 'Harga', en: 'Pricing' }, href: '#pricing' },
    ],
  },
  {
    id: 'explore',
    heading: { id: 'Eksplorasi', en: 'Explore' },
    links: [
      { label: { id: 'Testimoni', en: 'Testimonials' }, href: '#testimonials' },
      { label: { id: 'Produk', en: 'Products' }, href: '#other-products' },
    ],
  },
  {
    id: 'company',
    heading: { id: 'Perusahaan', en: 'Company' },
    links: [
      { label: { id: 'Tim', en: 'Team' }, href: '#our-team' },
      { label: { id: 'Kontak', en: 'Contact' }, href: '#contact' },
    ],
  },
];

const BOTTOM_LINKS = [
  { label: { id: 'Layanan', en: 'Services' }, href: '#services' },
  { label: { id: 'Harga', en: 'Pricing' }, href: '#pricing' },
  { label: { id: 'Kontak', en: 'Contact' }, href: '#contact' },
];

export function Footer() {
  const { pick, localize } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label={pick('Footer situs', 'Site footer')}
      className="relative z-20 isolate overflow-hidden bg-bg px-3 pt-4 pb-6 text-fg sm:px-6"
    >
      {/* Subtle brand wash behind the glass panel so liquid-glass blur refracts cleanly */}
      <div
        aria-hidden="true"
        className="trust-center-gradient pointer-events-none absolute inset-x-0 top-0 z-0 h-full opacity-70"
      />

      <div className="liquid-glass relative z-10 mx-auto max-w-7xl overflow-hidden rounded-[28px] border px-6 pt-14 pb-8 sm:px-10 sm:pt-16 sm:pb-10 lg:px-14">
        {/* Specular top-center glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(255,255,255,0.45),transparent_72%)] dark:bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(255,255,255,0.12),transparent_72%)]"
        />

        {/* Top content grid: Brand summary + 3 navigation columns */}
        <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left brand identity */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-fg transition-opacity hover:opacity-80"
            >
              <img
                src={smLogo}
                alt="ScaleMind"
                width={26}
                height={26}
                className="size-6.5 rounded-md object-contain"
              />
              <span>ScaleMind</span>
            </a>

            <p className="mt-3 max-w-xs text-pretty text-sm leading-relaxed text-fg-muted">
              {pick(
                'Website, aplikasi mobile, dan design system yang dibangun bersih dan siap berkembang sesuai target bisnis Anda.',
                'Websites, mobile apps, and design systems engineered cleanly and built to scale with your business goals.'
              )}
            </p>
          </div>

          {/* Right 3 link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.id}>
                <h2 className="font-display text-sm font-bold tracking-tight text-fg">
                  {localize(column.heading)}
                </h2>
                <ul className="mt-4 space-y-1.5">
                  {column.links.map((link) => (
                    <li key={`${column.id}-${link.href}-${link.label.en}`}>
                      <a
                        href={link.href}
                        className="group inline-flex min-h-9 items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        <span>{localize(link.label)}</span>
                        {link.withArrow ? (
                          <svg
                            viewBox="0 0 16 16"
                            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M3.5 8h9" />
                            <path d="M8.5 4.5L12 8l-3.5 3.5" />
                          </svg>
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom hairline divider + copyright & quick links */}
        <div className="relative z-10 mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>
            © {year} ScaleMind.{' '}
            {pick('Hak cipta dilindungi.', 'All rights reserved.')}
          </p>

          <nav
            aria-label={pick('Tautan bawah footer', 'Footer utility links')}
            className="flex flex-wrap items-center gap-5"
          >
            {BOTTOM_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-9 items-center transition-colors hover:text-fg"
              >
                {localize(link.label)}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
