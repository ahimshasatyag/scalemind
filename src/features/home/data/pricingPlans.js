// TODO: Sesuaikan nominal estimasi di bawah ini dengan tarif resmi layanan Anda.
export const PRICING_MODES = [
  {
    id: 'project',
    label: { id: 'Paket Proyek', en: 'Project Plan' },
    unit: { id: '/ proyek', en: '/ project' },
  },
  {
    id: 'retainer',
    label: { id: 'Maintenance', en: 'Maintenance' },
    unit: { id: '/ bulan', en: '/ month' },
  },
];

export const PRICING_PLANS = [
  {
    id: 'plan-website',
    name: { id: 'Website', en: 'Website' },
    description: {
      id: 'Untuk bisnis yang membutuhkan company profile, landing page, atau web app responsif siap rilis.',
      en: 'For businesses needing a launch-ready company profile, landing page, or responsive web app.',
    },
    projectPrice: 'Rp 3,5 jt',
    retainerPrice: 'Rp 750 rb',
    ctaLabel: { id: 'Pilih Paket Website', en: 'Choose Website Plan' },
    highlighted: false,
    badge: null,
    highlights: [
      {
        id: 'Desain & kode responsif desktop hingga mobile',
        en: 'Responsive design & code from desktop to mobile',
      },
      {
        id: 'Struktur performa muat cepat dan SEO teknis',
        en: 'Fast-loading performance and technical SEO structure',
      },
      {
        id: 'Integrasi formulir kontak atau CMS dasar',
        en: 'Contact form or foundational CMS integration',
      },
    ],
    includedHeading: { id: 'Termasuk dalam paket:', en: 'Included in this plan:' },
    included: [
      {
        id: 'Setup domain & deployment produksi',
        en: 'Domain setup & production deployment',
      },
      {
        id: 'Dokumentasi serah terima proyek',
        en: 'Project handover documentation',
      },
      {
        id: 'Dukungan revisi pasca rilis',
        en: 'Post-launch revision support',
      },
    ],
  },
  {
    id: 'plan-mobile',
    name: { id: 'Mobile', en: 'Mobile' },
    description: {
      id: 'Untuk produk yang memerlukan aplikasi Android & iOS stabil dengan pengalaman sentuh yang nyaman.',
      en: 'For products needing a reliable Android & iOS app with a smooth touch experience.',
    },
    projectPrice: 'Rp 6,5 jt',
    retainerPrice: 'Rp 1,2 jt',
    ctaLabel: { id: 'Pilih Paket Mobile', en: 'Choose Mobile Plan' },
    highlighted: false,
    badge: null,
    highlights: [
      {
        id: 'Aplikasi lintas platform Android & iOS',
        en: 'Cross-platform Android & iOS application',
      },
      {
        id: 'Integrasi REST/GraphQL API & autentikasi',
        en: 'REST/GraphQL API integration & authentication',
      },
      {
        id: 'Navigasi ramah sentuhan dan notifikasi dasar',
        en: 'Touch-friendly navigation and push notifications',
      },
    ],
    includedHeading: { id: 'Termasuk dalam paket:', en: 'Included in this plan:' },
    included: [
      {
        id: 'Pengujian perangkat multi ukuran layar',
        en: 'Multi-screen device testing',
      },
      {
        id: 'Pendampingan rilis Play Store & App Store',
        en: 'Play Store & App Store release assistance',
      },
      {
        id: 'Garansi perbaikan bug awal',
        en: 'Initial bug-fix warranty',
      },
    ],
  },
  {
    id: 'plan-desain',
    name: { id: 'Desain', en: 'Design' },
    description: {
      id: 'Untuk tim yang membutuhkan perancangan antarmuka UI/UX, prototipe, dan design system terstruktur.',
      en: 'For teams needing UI/UX interface design, interactive prototypes, and a structured design system.',
    },
    projectPrice: 'Rp 2,5 jt',
    retainerPrice: 'Rp 600 rb',
    ctaLabel: { id: 'Pilih Paket Desain', en: 'Choose Design Plan' },
    highlighted: false,
    badge: null,
    highlights: [
      {
        id: 'Wireframe alur pengguna & prototipe klik',
        en: 'User-flow wireframes & clickable prototypes',
      },
      {
        id: 'Desain UI lengkap Light Mode & Dark Mode',
        en: 'Complete Light Mode & Dark Mode UI design',
      },
      {
        id: 'Design system token warna & komponen',
        en: 'Color tokens & reusable component design system',
      },
    ],
    includedHeading: { id: 'Termasuk dalam paket:', en: 'Included in this plan:' },
    included: [
      {
        id: 'File sumber Figma terorganisir',
        en: 'Organized Figma source files',
      },
      {
        id: 'Panduan handoff untuk tim developer',
        en: 'Developer handoff guidelines',
      },
      {
        id: 'Sesi review desain berkala',
        en: 'Scheduled design review sessions',
      },
    ],
  },
  {
    id: 'plan-bundle',
    name: { id: 'Website & Mobile', en: 'Website & Mobile' },
    description: {
      id: 'Paket terpadu untuk membangun ekosistem web dan aplikasi mobile sekaligus dalam satu arsitektur sinkron.',
      en: 'All-in-one bundle to build your web and mobile ecosystem together in one synchronized architecture.',
    },
    projectPrice: 'Rp 8,9 jt',
    retainerPrice: 'Rp 1,7 jt',
    ctaLabel: { id: 'Pilih Paket Terpadu', en: 'Choose Bundle Plan' },
    highlighted: true,
    badge: { id: 'Terpadu', en: 'Bundle' },
    highlights: [
      {
        id: 'Web app + aplikasi mobile Android & iOS',
        en: 'Web app + Android & iOS mobile application',
      },
      {
        id: 'Satu design system dan API yang konsisten',
        en: 'One unified design system and consistent API',
      },
      {
        id: 'Laporan progres milestone lintas platform',
        en: 'Cross-platform milestone progress reporting',
      },
    ],
    includedHeading: {
      id: 'Semua di Website & Mobile, plus:',
      en: 'Everything in Website & Mobile, plus:',
    },
    included: [
      {
        id: 'Sinkronisasi akun & data lintas platform',
        en: 'Cross-platform account & data synchronization',
      },
      {
        id: 'Prioritas penjadwalan & QA menyeluruh',
        en: 'Priority scheduling & comprehensive QA',
      },
      {
        id: 'Dukungan garansi & handoff penuh',
        en: 'Full warranty & complete handover support',
      },
    ],
  },
];
