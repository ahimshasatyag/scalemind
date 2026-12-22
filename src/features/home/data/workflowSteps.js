import workflow1 from '@/assets/images/workflow1.jpeg';
import workflow2 from '@/assets/images/workflow2.jpeg';
import workflow3 from '@/assets/images/workflow3.jpeg';
import workflow4 from '@/assets/images/workflow4.jpeg';

export const WORKFLOW_STEPS = [
  {
    id: 'step-01',
    number: '01',
    title: {
      id: 'Konsultasi & Kebutuhan',
      en: 'Consultation & Discovery',
    },
    summary: {
      id: 'Diskusikan masalah atau target proyek Anda melalui WhatsApp/meeting singkat (Gratis).',
      en: 'Discuss your project goals or challenges via WhatsApp or a quick call (Free).',
    },
    caption: {
      id: 'Sesi pemetaan ruang lingkup dan target awal tanpa biaya.',
      en: 'Complimentary scope mapping and initial goal alignment session.',
    },
    illustrationVariant: 'consultation',
    imageSrc: workflow1,
  },
  {
    id: 'step-02',
    number: '02',
    title: {
      id: 'Penawaran & Kesepakatan',
      en: 'Proposal & Agreement',
    },
    summary: {
      id: 'Anda menerima rincian biaya, estimasi waktu, dan kontrak kerja yang transparan.',
      en: 'Receive a clear cost breakdown, timeline estimate, and transparent work agreement.',
    },
    caption: {
      id: 'Rincian estimasi, jadwal milestone, dan dokumen kesepakatan jelas.',
      en: 'Clear estimate, milestone schedule, and formal agreement documents.',
    },
    illustrationVariant: 'proposal',
    imageSrc: workflow2,
  },
  {
    id: 'step-03',
    number: '03',
    title: {
      id: 'Proses Pengerjaan',
      en: 'Build & Execution',
    },
    summary: {
      id: 'Tim mengeksekusi proyek dengan laporan progres berkala agar Anda selalu terpantau.',
      en: 'Our team executes the build with regular progress updates so you stay informed.',
    },
    caption: {
      id: 'Eksekusi terstruktur dengan pembaruan progres tiap tahap.',
      en: 'Structured execution with milestone updates at every stage.',
    },
    illustrationVariant: 'execution',
    imageSrc: workflow3,
  },
  {
    id: 'step-04',
    number: '04',
    title: {
      id: 'Serah Terima & Garansi',
      en: 'Handover & Warranty',
    },
    summary: {
      id: 'Hasil akhir diserahkan sesuai standar, lengkap dengan dukungan revisi atau garansi layanan.',
      en: 'Final deliverables are handed over to standard, complete with revision support and warranty.',
    },
    caption: {
      id: 'Penyerahan hasil akhir beserta dukungan revisi dan garansi.',
      en: 'Final handover backed by revision support and service warranty.',
    },
    illustrationVariant: 'handover',
    imageSrc: workflow4,
  },
];
