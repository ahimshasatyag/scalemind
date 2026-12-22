import profile1 from '@/assets/images/profile1.png';
import profile2 from '@/assets/images/profile2.png';
import profile3 from '@/assets/images/profile3.png';

// TODO: Lengkapi nama anggota 03, peran, dan URL profil sosial tim Anda.
export const TEAM_MEMBERS = [
  {
    id: 'team-01',
    slot: '01',
    initials: 'AH',
    name: { id: 'Ahimsha', en: 'Ahimsha' },
    role: { id: 'Sofware Engineering', en: 'Sofware Engineering' },
    photoSrc: profile1,
    socials: [
      { label: 'GitHub', icon: 'github', href: 'https://github.com' },
      { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com' },
      { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com' },
    ],
  },
  {
    id: 'team-02',
    slot: '02',
    initials: 'SA',
    name: { id: 'Satya', en: 'Satya' },
    role: { id: 'Fullstack Developer', en: 'Fullstack Developer' },
    photoSrc: profile2,
    socials: [
      { label: 'GitHub', icon: 'github', href: 'https://github.com' },
      { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com' },
      { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com' },
    ],
  },
  {
    id: 'team-03',
    slot: '03',
    initials: 'T3',
    name: { id: 'Graha', en: 'Graha' },
    role: { id: 'UI/UX Designer', en: 'UI/UX Designer' },
    photoSrc: profile3,
    socials: [
      { label: 'GitHub', icon: 'github', href: 'https://github.com' },
      { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com' },
      { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com' },
    ],
  },
];
