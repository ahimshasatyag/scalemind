export const DEFAULT_CERTIFICATION_SLOTS = [
  {
    id: 'cert-slot-01',
    slot: '01',
    label: {
      id: 'Container Sertifikasi Utama',
      en: 'Primary Certification Container',
    },
    hint: {
      id: 'Container siap untuk sertifikat layanan utama atau kredensial resmi Anda.',
      en: 'Container ready for your main service certificate or official credential.',
    },
    featured: true,
  },
  {
    id: 'cert-slot-02',
    slot: '02',
    label: {
      id: 'Container Akreditasi',
      en: 'Accreditation Container',
    },
    hint: {
      id: 'Container siap untuk lisensi pendukung, catatan audit, atau bukti kemitraan.',
      en: 'Container ready for secondary license, audit record, or partner proof.',
    },
    featured: false,
  },
  {
    id: 'cert-slot-03',
    slot: '03',
    label: {
      id: 'Container Catatan Verifikasi',
      en: 'Verification Record Container',
    },
    hint: {
      id: 'Container siap untuk lencana verifikasi, nomor registrasi, atau surat resmi.',
      en: 'Container ready for verification badge, registry ID, or signed letter.',
    },
    featured: false,
  },
];
