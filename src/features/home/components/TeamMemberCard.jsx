import { useLanguage } from '@/i18n';

function SocialIcon({ type }) {
  switch (type) {
    case 'github':
      return (
        <svg viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10 2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.48c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.88 2.34.67.07-.52.28-.88.51-1.08-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48v2.2c0 .21.14.46.55.38A8 8 0 0 0 10 2Z"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden="true">
          <path d="M5.4 7.5H2.8v9.7h2.6V7.5ZM4.1 3.3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM17.2 11.6c0-2.8-1.5-4.3-3.7-4.3-1.6 0-2.5.9-2.9 1.6V7.5H8.1v9.7h2.6v-5c0-1.3.7-2.2 1.9-2.2 1.1 0 1.9.7 1.9 2.2v5h2.7v-5.6Z" />
        </svg>
      );
    case 'instagram':
    default:
      return (
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="3.8" />
          <circle cx="10" cy="10" r="3.2" />
          <circle cx="14.1" cy="5.9" r="0.85" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function TeamMemberCard({ member }) {
  const { localize } = useLanguage();
  const socials = Array.isArray(member.socials) ? member.socials : [];
  const memberName = localize(member.name);
  const memberRole = localize(member.role);

  return (
    <article className="liquid-glass-inverted group relative flex min-h-[340px] flex-col items-center justify-start overflow-hidden rounded-2xl border px-6 pt-9 pb-24 text-center text-light transition-all duration-300 ease-out hover:-translate-y-2 hover:border-secondary/75 focus-within:-translate-y-2 focus-within:border-secondary/75 md:pb-12 dark:text-primary">
      {/* Large centered circular avatar with hover zoom + crisp ring */}
      <div className="relative z-10 transition-transform duration-300 ease-out md:group-hover:-translate-y-1.5 md:group-focus-within:-translate-y-1.5">
        <div className="mx-auto size-36 overflow-hidden rounded-full border-2 border-light/18 bg-primary shadow-sm transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-secondary group-hover:shadow-[0_10px_26px_rgba(4,33,207,0.32)] group-focus-within:scale-105 group-focus-within:border-secondary dark:border-primary/18 dark:bg-light">
          {member.photoSrc ? (
            <img
              src={member.photoSrc}
              alt={memberName}
              width={144}
              height={144}
              loading="lazy"
              className="size-full bg-white object-cover object-center"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-full flex-col items-center justify-center bg-gradient-to-br from-secondary via-tertiary to-primary text-light"
            >
              <span className="font-display text-3xl font-extrabold tracking-tight">
                {member.initials}
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-[0.14em] opacity-75 uppercase">
                Slot {member.slot}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Centered name & role sliding gently upward on hover to make room for the rising dome */}
      <div className="relative z-10 mt-6 transition-transform duration-300 ease-out md:group-hover:-translate-y-5 md:group-focus-within:-translate-y-5">
        <h3 className="font-display text-lg font-extrabold tracking-[0.06em] text-light uppercase dark:text-primary">
          {memberName}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#A0A0AC] sm:text-sm dark:text-[#42424A]">
          {memberRole}
        </p>
      </div>

      {/* Curved rising bottom dome holding GitHub, LinkedIn, Instagram icons */}
      <div className="absolute inset-x-[-14%] -bottom-4 z-20 flex h-28 items-center justify-center rounded-t-[50%] border-t border-light/18 bg-[#121426]/95 pt-2 backdrop-blur-md transition-all duration-300 ease-out md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 dark:border-primary/16 dark:bg-[#E7E9F6]/95">
        <div className="flex items-center justify-center gap-2.5 pb-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} ${memberName}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-light/85 transition-colors hover:bg-light/15 hover:text-[#8096FF] active:scale-95 dark:text-primary/85 dark:hover:bg-primary/10 dark:hover:text-secondary"
            >
              <SocialIcon type={social.icon} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
