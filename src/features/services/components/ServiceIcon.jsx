export function ServiceIcon({ variant, className = 'size-10' }) {
  switch (variant) {
    case 'website':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M15 12L7 20l8 8" />
          <path d="M25 12l8 8-8 8" />
          <path d="M22.5 9.5L17.5 30.5" />
        </svg>
      );

    case 'mobile':
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="11" y="5" width="18" height="30" rx="4" />
          <path d="M17 9.5h6" />
          <circle cx="20" cy="30" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'design':
    default:
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M20 6C12.3 6 6 12.1 6 19.6c0 7.6 6.1 13.4 13.4 13.4h2.2c2.2 0 3.9-1.7 3.9-3.8 0-1-.4-1.9-1-2.6-.6-.7-1-1.5-1-2.5 0-2.1 1.7-3.7 3.8-3.7h2.4c2.9 0 5.3-2.3 5.3-5.2C35 10.2 28.2 6 20 6z" />
          <circle cx="14" cy="18.5" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="18.5" cy="13" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="25.5" cy="13.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
