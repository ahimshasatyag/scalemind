import web1 from '@/assets/images/web1.png';
import web2 from '@/assets/images/web2.png';
import web3 from '@/assets/images/web3.png';
import web4 from '@/assets/images/web4.png';
import web5 from '@/assets/images/web5.png';
import web6 from '@/assets/images/web6.png';

export const SHOWCASE_ITEMS = [
  {
    id: 'web-01',
    slot: '01',
    title: { id: 'Nontonin', en: 'Nontonin' },
    category: { id: 'Platform Pemesanan Bioskop', en: 'Cinema Booking Platform' },
    description: {
      id: 'Antarmuka web bioskop gelap bergaya sinematik dengan katalog film tayang, pilihan studio IMAX dan Dolby, serta alur pesan kursi cepat.',
      en: 'Cinematic dark-mode cinema web interface featuring live movie schedules, IMAX and Dolby studio filters, and streamlined seat booking.',
    },
    artVariant: 'cobalt-orbs',
    rotationClass: '-rotate-[2deg] translate-y-2',
    imageSrc: web1,
  },
  {
    id: 'web-02',
    slot: '02',
    title: { id: 'Naracore ERP', en: 'Naracore ERP' },
    category: { id: 'Dashboard Enterprise ERP', en: 'Enterprise ERP Dashboard' },
    description: {
      id: 'Workspace ERP eksekutif bergaya Fiori Launchpad dengan ringkasan keuangan real-time, grafik tren buku besar, komposisi akun, dan pusat persetujuan.',
      en: 'Executive Fiori Launchpad ERP workspace with real-time financial KPIs, general ledger trend charts, account composition, and approval inbox.',
    },
    artVariant: 'focal-bloom',
    rotationClass: 'rotate-[1.5deg] -translate-y-1',
    featured: true,
    imageSrc: web2,
  },
  {
    id: 'web-03',
    slot: '03',
    title: { id: 'Eka Maju Mesinindo', en: 'Eka Maju Mesinindo' },
    category: { id: 'Website Eka Maju Mesinindo', en: 'Eka Maju Mesinindo Website' },
    description: {
      id: 'Portal resmi distributor mesin industri dan sistem perekatan Baumer HHS lengkap dengan pencarian mesin, dukungan dwibahasa, dan keranjang penawaran.',
      en: 'Official Eka Maju Mesinindo machinery and Baumer HHS gluing system portal with product search, bilingual switching, and inquiry cart.',
    },
    artVariant: 'horizon-waves',
    rotationClass: '-rotate-[1.5deg] translate-y-1',
    imageSrc: web3,
  },
  {
    id: 'web-04',
    slot: '04',
    title: { id: 'TempStyle', en: 'TempStyle' },
    category: { id: 'Aplikasi Rekomendasi Outfit', en: 'Weather Outfit Web App' },
    description: {
      id: 'Aplikasi web gaya hidup modern yang merekomendasikan kombinasi pakaian cerdas secara real-time berdasarkan suhu, kelembapan, dan kondisi cuaca.',
      en: 'Modern lifestyle web application recommending smart outfit combinations in real time based on temperature, humidity, and sky conditions.',
    },
    artVariant: 'signal-beams',
    rotationClass: 'rotate-[2deg] translate-y-2',
    imageSrc: web4,
  },
  {
    id: 'web-05',
    slot: '05',
    title: { id: 'EMMA ERP Solutions', en: 'EMMA ERP Solutions' },
    category: { id: 'Aplikasi Mobile ERP', en: 'Mobile ERP System' },
    description: {
      id: 'Sistem ERP mobile terintegrasi untuk kontrol dokumen induk, manajemen data karyawan dan produk, pelacakan permintaan real-time, serta kontrol pembayaran.',
      en: 'Integrated mobile ERP system combining master document control, centralized employee and product data, real-time request tracking, and payment control.',
    },
    artVariant: 'percent-grid',
    rotationClass: '-rotate-[2deg] translate-y-1',
    imageSrc: web5,
  },
  {
    id: 'web-06',
    slot: '06',
    title: { id: 'EMM Services', en: 'EMM Services' },
    category: { id: 'Aplikasi Mobile Layanan Lapangan', en: 'Field Service Mobile App' },
    description: {
      id: 'Aplikasi mobile operasional purnajual dengan fitur Customer Service Request (CSR), pemantauan tiket (CST), laporan kerja teknisi (LKT), persetujuan cepat, serta keamanan OTP dan 2FA.',
      en: 'After-sales service operations mobile app featuring Customer Service Requests (CSR), ticket monitoring (CST), technician work reports (LKT), fast approval, and OTP with 2FA.',
    },
    artVariant: 'editorial-frame',
    rotationClass: 'rotate-[1.5deg] translate-y-2',
    imageSrc: web6,
  },
];
