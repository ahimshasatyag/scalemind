import { useLanguage } from '@/i18n';
import { TEAM_MEMBERS } from '../data/teamMembers';
import { TeamMemberCard } from './TeamMemberCard';

export function OurTeamSection({
  children,
  members = TEAM_MEMBERS,
  status = 'ready',
  errorMessage,
  onRetry,
}) {
  const { pick } = useLanguage();

  return (
    <section
      id="our-team"
      aria-labelledby="our-team-heading"
      className="relative z-30 -mt-px scroll-mt-24 overflow-x-clip bg-primary text-light dark:bg-light dark:text-primary"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8096FF] uppercase dark:text-secondary">
            {pick('TIM KAMI', 'OUR TEAM')}
          </p>
          <h2
            id="our-team-heading"
            className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-light sm:text-5xl dark:text-primary"
          >
            {pick('Tim di Balik ScaleMind', 'The Team Behind ScaleMind')}
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-[#A0A0AC] sm:text-base dark:text-[#42424A]">
            {pick(
              'Arahkan kursor pada kartu anggota tim untuk menampilkan panel aksi, atau ganti slot placeholder dengan foto dan profil asli tim Anda.',
              'Hover over a team card to reveal quick social links, or replace the placeholder slots with your real team photos and profiles.'
            )}
          </p>
        </div>

        <div className="mt-14 sm:mt-16">
          {status === 'loading' ? (
            <div
              role="status"
              aria-live="polite"
              className="grid gap-7 md:grid-cols-3"
            >
              <span className="sr-only">
                {pick('Memuat container tim...', 'Loading team members...')}
              </span>
              {Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="min-h-[340px] animate-pulse rounded-2xl border border-light/14 bg-[#14141E] dark:border-primary/14 dark:bg-[#EAEAEA]"
                />
              ))}
            </div>
          ) : status === 'error' ? (
            <div className="mx-auto max-w-md rounded-2xl border border-light/14 bg-[#12121B] p-8 text-center dark:border-primary/14 dark:bg-[#EAEAEA]">
              <p className="text-sm font-semibold">
                {errorMessage ??
                  pick('Gagal memuat container tim.', 'Failed to load team container.')}
              </p>
              <p className="mt-1 text-xs opacity-75">
                {pick(
                  'Periksa data anggota tim lalu coba muat ulang.',
                  'Check your team member data and try again.'
                )}
              </p>
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-fg hover:bg-accent-hover"
                >
                  {pick('Muat Ulang', 'Retry')}
                </button>
              ) : null}
            </div>
          ) : children ? (
            <div>{children}</div>
          ) : members.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-light/20 bg-[#12121B] p-8 text-center dark:border-primary/20 dark:bg-[#EAEAEA]">
              <p className="text-sm font-semibold">
                {pick(
                  'Belum ada profil anggota tim yang ditambahkan.',
                  'No team member profiles added yet.'
                )}
              </p>
              <p className="mt-1 text-xs opacity-75">
                {pick(
                  'Tambahkan data anggota tim di src/features/home/data/teamMembers.js.',
                  'Add team member entries in src/features/home/data/teamMembers.js.'
                )}
              </p>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-3">
              {members.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
