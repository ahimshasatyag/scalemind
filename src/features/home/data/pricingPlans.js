// TODO: Sesuaikan nominal estimasi di bawah ini dengan tarif resmi layanan Anda.
export const PRICING_MODES = [
  { id: 'project', label: 'Paket Proyek', unit: '/ proyek' },
  { id: 'retainer', label: 'Maintenance', unit: '/ bulan' },
];

export const PRICING_PLANS = [
  {
    id: 'plan-website',
    name: 'Website',
    description:
      'Untuk bisnis yang membutuhkan company profile, landing page, atau web app responsif siap rilis.',
    projectPrice: 'Rp 3,5 jt',
    retainerPrice: 'Rp 750 rb',
    ctaLabel: 'Pilih Paket Website',
    highlighted: false,
    badge: null,
    highlights: [
      'Desain & kode responsif desktop hingga mobile',
      'Struktur performa muat cepat dan SEO teknis',
      'Integrasi formulir kontak atau CMS dasar',
    ],
    includedHeading: 'Termasuk dalam paket:',
    included: [
      'Setup domain & deployment produksi',
      'Dokumentasi serah terima proyek',
      'Dukungan revisi pasca rilis',
    ],
  },
  {
    id: 'plan-mobile',
    name: 'Mobile',
    description:
      'Untuk produk yang memerlukan aplikasi Android & iOS stabil dengan pengalaman sentuh yang nyaman.',
    projectPrice: 'Rp 6,5 jt',
    retainerPrice: 'Rp 1,2 jt',
    ctaLabel: 'Pilih Paket Mobile',
    highlighted: false,
    badge: null,
    highlights: [
      'Aplikasi lintas platform Android & iOS',
      'Integrasi REST/GraphQL API & autentikasi',
      'Navigasi ramah sentuhan dan notifikasi dasar',
    ],
    includedHeading: 'Termasuk dalam paket:',
    included: [
      'Pengujian perangkat multi ukuran layar',
      'Pendampingan rilis Play Store & App Store',
      'Garansi perbaikan bug awal',
    ],
  },
  {
    id: 'plan-desain',
    name: 'Desain',
    description:
      'Untuk tim yang membutuhkan perancangan antarmuka UI/UX, prototipe, dan design system terstruktur.',
    projectPrice: 'Rp 2,5 jt',
    retainerPrice: 'Rp 600 rb',
    ctaLabel: 'Pilih Paket Desain',
    highlighted: false,
    badge: null,
    highlights: [
      'Wireframe alur pengguna & prototipe klik',
      'Desain UI lengkap Light Mode & Dark Mode',
      'Design system token warna & komponen',
    ],
    includedHeading: 'Termasuk dalam paket:',
    included: [
      'File sumber Figma terorganisir',
      'Panduan handoff untuk tim developer',
      'Sesi review desain berkala',
    ],
  },
  {
    id: 'plan-bundle',
    name: 'Website & Mobile',
    description:
      'Paket terpadu untuk membangun ekosistem web dan aplikasi mobile sekaligus dalam satu arsitektur sinkron.',
    projectPrice: 'Rp 8,9 jt',
    retainerPrice: 'Rp 1,7 jt',
    ctaLabel: 'Pilih Paket Terpadu',
    highlighted: true,
    badge: 'Terpadu',
    highlights: [
      'Web app + aplikasi mobile Android & iOS',
      'Satu design system dan API yang konsisten',
      'Laporan progres milestone lintas platform',
    ],
    includedHeading: 'Semua di Website & Mobile, plus:',
    included: [
      'Sinkronisasi akun & data lintas platform',
      'Prioritas penjadwalan & QA menyeluruh',
      'Dukungan garansi & handoff penuh',
    ],
  },
];
