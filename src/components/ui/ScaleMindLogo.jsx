import { useId } from 'react';

function HemispherePaths({ gradientId }) {
  return (
    <g fill={`url(#${gradientId})`}>
      {/* Upper crown + inner sweeping lobe framing the central star */}
      <path d="M 96 101 C 96 83 91 71 76 64 C 71 62 71 58 76 56 C 89 53 96 43 96 31 C 96 20 80 18 71 29 C 66 36 65 44 68 50 C 63 46 61 39 62 33 C 49 36 44 53 53 68 C 63 83 84 86 96 101 Z" />

      {/* Mid-upper curved feather lobe */}
      <path d="M 43 55 C 31 66 32 85 47 96 C 63 107 84 108 96 126 C 96 111 82 98 63 90 C 48 83 41 71 43 55 Z" />

      {/* Mid-lower main wing sweeping down into the rounded stem base */}
      <path d="M 31 86 C 21 103 28 123 48 130 C 65 136 81 141 82 152 C 83 161 76 169 67 173 C 79 182 96 177 96 163 L 96 146 C 96 130 82 117 60 111 C 42 106 32 98 31 86 Z" />

      {/* Lower outer double-scalloped wing tucked under the stem curve */}
      <path d="M 34 123 C 30 137 39 149 55 151 C 50 154 45 155 41 154 C 44 164 56 170 68 164 C 75 160 77 151 73 144 C 66 136 50 134 34 123 Z" />
    </g>
  );
}

export function ScaleMindLogo({ className = 'size-16', title = 'ScaleMind' }) {
  const rawId = useId();
  const gradientId = `scalemind-logo-grad-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={title}
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="100"
          y1="20"
          x2="100"
          y2="180"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0EA5FF" />
          <stop offset="34%" stopColor="#0462E8" />
          <stop offset="64%" stopColor="#0421CF" />
          <stop offset="86%" stopColor="#100382" />
          <stop offset="100%" stopColor="#080D54" />
        </linearGradient>
      </defs>

      {/* Left hemisphere */}
      <HemispherePaths gradientId={gradientId} />

      {/* Mirrored right hemisphere */}
      <g transform="translate(200 0) scale(-1 1)">
        <HemispherePaths gradientId={gradientId} />
      </g>

      {/* Center 4-point sparkle star */}
      <path
        d="M 100 46 Q 102.5 57.5 114 60 Q 102.5 62.5 100 74 Q 97.5 62.5 86 60 Q 97.5 57.5 100 46 Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
}
