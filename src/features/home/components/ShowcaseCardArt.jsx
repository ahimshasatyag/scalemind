export function ShowcaseCardArt({ variant, title, slot }) {
  switch (variant) {
    case 'cobalt-orbs':
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#080808" />
          <circle cx="210" cy="145" r="88" fill="#100382" opacity="0.95" />
          <circle cx="195" cy="140" r="52" fill="#0421CF" />
          <circle cx="105" cy="285" r="68" fill="#100382" opacity="0.85" />
          <circle cx="96" cy="278" r="34" fill="#0421CF" opacity="0.9" />
          <circle cx="235" cy="325" r="30" fill="#E0E0E0" opacity="0.22" />
          <circle cx="195" cy="140" r="18" fill="#E0E0E0" opacity="0.85" />
          <text
            x="24"
            y="392"
            fill="#E0E0E0"
            opacity="0.72"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );

    case 'percent-grid':
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#080808" />
          <path d="M0 0 H300 V420 H0 Z" fill="#100382" opacity="0.45" />
          <path
            d="M-20 80 L320 20 M-20 160 L320 100 M-20 240 L320 180 M-20 320 L320 260 M-20 400 L320 340"
            stroke="#0421CF"
            strokeWidth="22"
            opacity="0.35"
          />
          <circle cx="110" cy="182" r="24" fill="none" stroke="#E0E0E0" strokeWidth="14" />
          <circle cx="190" cy="264" r="24" fill="none" stroke="#E0E0E0" strokeWidth="14" />
          <line
            x1="198"
            y1="158"
            x2="102"
            y2="288"
            stroke="#E0E0E0"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <text
            x="24"
            y="392"
            fill="#E0E0E0"
            opacity="0.72"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );

    case 'monochrome-prism':
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#111116" />
          <polygon points="150,74 264,344 36,344" fill="#E0E0E0" opacity="0.92" />
          <polygon points="150,74 264,344 150,290" fill="#080808" opacity="0.72" />
          <circle cx="150" cy="204" r="46" fill="#080808" />
          <circle cx="150" cy="204" r="22" fill="#0421CF" />
          <circle cx="150" cy="204" r="8" fill="#E0E0E0" />
          <text
            x="24"
            y="392"
            fill="#E0E0E0"
            opacity="0.72"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );

    case 'focal-bloom':
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#080808" />
          <ellipse cx="150" cy="210" rx="115" ry="150" fill="#100382" opacity="0.65" />
          <g transform="translate(150 212)">
            <ellipse rx="28" ry="98" fill="#E0E0E0" opacity="0.9" />
            <ellipse rx="28" ry="98" transform="rotate(38)" fill="#E0E0E0" opacity="0.72" />
            <ellipse rx="28" ry="98" transform="rotate(-38)" fill="#E0E0E0" opacity="0.72" />
            <ellipse rx="24" ry="86" transform="rotate(76)" fill="#E0E0E0" opacity="0.46" />
            <ellipse rx="24" ry="86" transform="rotate(-76)" fill="#E0E0E0" opacity="0.46" />
            <circle r="20" fill="#080808" />
          </g>
          <text
            x="24"
            y="392"
            fill="#E0E0E0"
            opacity="0.72"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );

    case 'horizon-waves':
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#E0E0E0" />
          <rect y="185" width="300" height="235" fill="#100382" />
          <path d="M0 205 Q75 170 150 205 T300 205 V420 H0 Z" fill="#0421CF" opacity="0.82" />
          <path d="M0 278 Q90 246 180 278 T300 278 V420 H0 Z" fill="#080808" />
          <circle cx="150" cy="134" r="34" fill="#080808" />
          <text
            x="24"
            y="392"
            fill="#E0E0E0"
            opacity="0.78"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );

    case 'signal-beams':
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#100382" />
          <polygon points="0,330 300,115 300,205 0,420" fill="#0421CF" />
          <polygon points="30,420 300,225 300,315 155,420" fill="#080808" />
          <polygon points="150,120 218,225 150,330 82,225" fill="#E0E0E0" opacity="0.92" />
          <polygon points="150,158 190,225 150,292 110,225" fill="#0421CF" />
          <text
            x="24"
            y="392"
            fill="#E0E0E0"
            opacity="0.78"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );

    case 'editorial-frame':
    default:
      return (
        <svg
          viewBox="0 0 300 420"
          className="size-full object-cover"
          role="img"
          aria-label={`${title} artwork`}
        >
          <rect width="300" height="420" fill="#E0E0E0" />
          <rect x="28" y="64" width="244" height="278" rx="14" fill="#080808" />
          <rect x="52" y="96" width="196" height="142" rx="8" fill="#100382" />
          <rect x="52" y="258" width="128" height="16" rx="4" fill="#E0E0E0" opacity="0.88" />
          <rect x="52" y="286" width="84" height="12" rx="4" fill="#0421CF" />
          <text
            x="24"
            y="392"
            fill="#080808"
            opacity="0.72"
            fontSize="13"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            REEL {slot}
          </text>
        </svg>
      );
  }
}
