import service1 from '@/assets/images/service1.jpeg';
import service2 from '@/assets/images/service2.jpeg';
import service3 from '@/assets/images/service3.jpeg';

export const SERVICE_ITEMS = [
  {
    id: 'service-website',
    indexLabel: '( 001 )',
    code: '001',
    title: { id: 'WEBSITE', en: 'WEBSITE' },
    subtitle: {
      id: 'Web App & Company Profile',
      en: 'Web App & Company Profile',
    },
    description: {
      id: 'Pengembangan website responsif dan aplikasi web cepat dengan arsitektur bersih yang dibangun sesuai target bisnis Anda.',
      en: 'Responsive websites and fast web applications built with clean architecture tailored to your business goals.',
    },
    washClass: 'service-card-wash-1',
    iconVariant: 'website',
    imageSrc: service1,
    deliverables: [
      {
        id: 'Company profile, landing page, dan web app kustom',
        en: 'Company profiles, landing pages, and custom web apps',
      },
      {
        id: 'Tata letak responsif dari desktop hingga perangkat mobile',
        en: 'Responsive layouts from desktop down to mobile devices',
      },
      {
        id: 'Optimasi kecepatan muat dan struktur SEO teknis',
        en: 'Load-speed optimization and technical SEO structure',
      },
      {
        id: 'Dokumentasi serah terima dan dukungan pasca rilis',
        en: 'Handover documentation and post-launch support',
      },
    ],
  },
  {
    id: 'service-mobile',
    indexLabel: '( 002 )',
    code: '002',
    title: { id: 'MOBILE', en: 'MOBILE' },
    subtitle: {
      id: 'Aplikasi Android & iOS',
      en: 'Android & iOS Application',
    },
    description: {
      id: 'Aplikasi mobile Android dan iOS yang stabil, nyaman dipakai setiap hari, dan terhubung langsung ke sistem backend Anda.',
      en: 'Reliable Android and iOS mobile apps designed for everyday comfort and seamlessly connected to your backend.',
    },
    washClass: 'service-card-wash-2',
    iconVariant: 'mobile',
    imageSrc: service2,
    deliverables: [
      {
        id: 'Pengembangan aplikasi lintas platform Android & iOS',
        en: 'Cross-platform Android & iOS application development',
      },
      {
        id: 'Navigasi ramah sentuhan dengan dukungan state offline dasar',
        en: 'Touch-friendly navigation with foundational offline state support',
      },
      {
        id: 'Integrasi API, autentikasi, dan notifikasi real-time',
        en: 'API integration, authentication, and real-time notifications',
      },
      {
        id: 'Pendampingan publikasi ke Play Store dan App Store',
        en: 'Guided publishing to Google Play Store and Apple App Store',
      },
    ],
  },
  {
    id: 'service-desain',
    indexLabel: '( 003 )',
    code: '003',
    title: { id: 'DESAIN', en: 'DESIGN' },
    subtitle: {
      id: 'UI/UX & Design System',
      en: 'UI/UX & Design System',
    },
    description: {
      id: 'Perancangan antarmuka UI/UX, design system komponen, dan identitas visual yang konsisten untuk produk digital Anda.',
      en: 'UI/UX interface design, reusable component design systems, and consistent visual identity for your digital product.',
    },
    washClass: 'service-card-wash-3',
    iconVariant: 'design',
    imageSrc: service3,
    deliverables: [
      {
        id: 'Wireframe alur pengguna dan prototipe interaktif',
        en: 'User-flow wireframes and interactive prototypes',
      },
      {
        id: 'Desain antarmuka lengkap mode terang dan mode gelap',
        en: 'Complete interface design for both light and dark modes',
      },
      {
        id: 'Token warna, tipografi, dan komponen UI siap pakai',
        en: 'Color tokens, typography scales, and ready-to-build UI components',
      },
      {
        id: 'File desain rapi dan siap dikerjakan tim developer',
        en: 'Clean design files organized for smooth developer handoff',
      },
    ],
  },
];
