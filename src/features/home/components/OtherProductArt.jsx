export function OtherProductArt({ variant, title }) {
  switch (variant) {
    case 'workspace':
      return (
        <svg
          viewBox="0 0 480 360"
          className="size-full object-cover"
          role="img"
          aria-label={`Pratinjau visual ${title}`}
        >
          <defs>
            <linearGradient id="op-bg-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#100382" />
              <stop offset="58%" stopColor="#0421CF" />
              <stop offset="100%" stopColor="#080808" />
            </linearGradient>
          </defs>
          <rect width="480" height="360" fill="url(#op-bg-1)" />
          <circle cx="385" cy="70" r="95" fill="#E0E0E0" opacity="0.14" />
          <circle cx="85" cy="300" r="80" fill="#080808" opacity="0.35" />

          {/* Vivid app window frame */}
          <rect
            x="42"
            y="44"
            width="396"
            height="252"
            rx="18"
            fill="#080808"
            fillOpacity="0.88"
            stroke="#E0E0E0"
            strokeOpacity="0.24"
          />
          <rect x="64" y="68" width="108" height="204" rx="12" fill="#100382" opacity="0.82" />
          <rect x="82" y="90" width="72" height="10" rx="5" fill="#E0E0E0" opacity="0.92" />
          <rect x="82" y="116" width="60" height="8" rx="4" fill="#E0E0E0" opacity="0.5" />
          <rect x="82" y="136" width="68" height="8" rx="4" fill="#E0E0E0" opacity="0.5" />
          <rect x="82" y="156" width="52" height="8" rx="4" fill="#0421CF" />

          <rect x="192" y="68" width="224" height="114" rx="12" fill="#0421CF" opacity="0.92" />
          <rect x="212" y="92" width="120" height="12" rx="6" fill="#E0E0E0" />
          <rect x="212" y="114" width="166" height="8" rx="4" fill="#E0E0E0" opacity="0.72" />
          <rect x="212" y="142" width="76" height="22" rx="11" fill="#080808" />

          <rect x="192" y="198" width="104" height="74" rx="12" fill="#161628" stroke="#E0E0E0" strokeOpacity="0.16" />
          <rect x="312" y="198" width="104" height="74" rx="12" fill="#161628" stroke="#0421CF" strokeOpacity="0.55" />
          <rect x="210" y="220" width="56" height="9" rx="4.5" fill="#E0E0E0" opacity="0.88" />
          <rect x="210" y="240" width="68" height="7" rx="3.5" fill="#E0E0E0" opacity="0.45" />
          <rect x="330" y="220" width="56" height="9" rx="4.5" fill="#E0E0E0" opacity="0.88" />
          <rect x="330" y="240" width="68" height="7" rx="3.5" fill="#0421CF" />
        </svg>
      );

    case 'mobile-kit':
      return (
        <svg
          viewBox="0 0 480 360"
          className="size-full object-cover"
          role="img"
          aria-label={`Pratinjau visual ${title}`}
        >
          <defs>
            <linearGradient id="op-bg-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0421CF" />
              <stop offset="52%" stopColor="#100382" />
              <stop offset="100%" stopColor="#080808" />
            </linearGradient>
          </defs>
          <rect width="480" height="360" fill="url(#op-bg-2)" />
          <circle cx="110" cy="85" r="105" fill="#E0E0E0" opacity="0.16" />
          <circle cx="390" cy="290" r="95" fill="#0421CF" opacity="0.55" />

          {/* Tilted secondary phone card */}
          <g transform="rotate(-8 175 190)">
            <rect
              x="92"
              y="62"
              width="144"
              height="248"
              rx="24"
              fill="#100382"
              stroke="#E0E0E0"
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            <rect x="112" y="96" width="104" height="68" rx="12" fill="#0421CF" />
            <rect x="112" y="180" width="84" height="10" rx="5" fill="#E0E0E0" opacity="0.9" />
            <rect x="112" y="200" width="104" height="8" rx="4" fill="#E0E0E0" opacity="0.5" />
            <rect x="112" y="220" width="68" height="8" rx="4" fill="#E0E0E0" opacity="0.4" />
          </g>

          {/* Primary foreground phone */}
          <rect
            x="212"
            y="38"
            width="162"
            height="282"
            rx="28"
            fill="#080808"
            stroke="#E0E0E0"
            strokeOpacity="0.32"
            strokeWidth="2.2"
          />
          <rect x="272" y="54" width="42" height="6" rx="3" fill="#E0E0E0" opacity="0.4" />
          <rect x="232" y="78" width="122" height="96" rx="16" fill="#0421CF" />
          <circle cx="264" cy="116" r="18" fill="#E0E0E0" />
          <rect x="294" y="106" width="44" height="8" rx="4" fill="#E0E0E0" />
          <rect x="294" y="122" width="32" height="6" rx="3" fill="#E0E0E0" opacity="0.7" />
          <rect x="232" y="192" width="122" height="44" rx="12" fill="#16162A" />
          <rect x="248" y="206" width="76" height="8" rx="4" fill="#E0E0E0" opacity="0.88" />
          <rect x="248" y="220" width="52" height="6" rx="3" fill="#E0E0E0" opacity="0.45" />
          <rect x="232" y="248" width="122" height="44" rx="12" fill="#100382" />
          <rect x="248" y="262" width="84" height="8" rx="4" fill="#E0E0E0" />
        </svg>
      );

    case 'design-kit':
    default:
      return (
        <svg
          viewBox="0 0 480 360"
          className="size-full object-cover"
          role="img"
          aria-label={`Pratinjau visual ${title}`}
        >
          <defs>
            <linearGradient id="op-bg-3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0E0E0" />
              <stop offset="52%" stopColor="#C4CCF7" />
              <stop offset="100%" stopColor="#0421CF" />
            </linearGradient>
          </defs>
          <rect width="480" height="360" fill="url(#op-bg-3)" />
          <circle cx="400" cy="80" r="110" fill="#100382" opacity="0.22" />

          {/* Color token swatches */}
          <rect x="44" y="44" width="176" height="122" rx="18" fill="#080808" />
          <circle cx="88" cy="105" r="24" fill="#0421CF" />
          <circle cx="132" cy="105" r="24" fill="#100382" />
          <circle cx="176" cy="105" r="24" fill="#E0E0E0" />

          {/* Typography specimen card */}
          <rect x="240" y="44" width="196" height="122" rx="18" fill="#100382" />
          <text
            x="266"
            y="112"
            fill="#E0E0E0"
            fontSize="44"
            fontWeight="800"
            letterSpacing="-2"
          >
            Aa
          </text>
          <rect x="266" y="132" width="124" height="8" rx="4" fill="#E0E0E0" opacity="0.65" />

          {/* Component kit row */}
          <rect x="44" y="186" width="392" height="124" rx="18" fill="#080808" fillOpacity="0.92" />
          <rect x="68" y="214" width="118" height="36" rx="18" fill="#0421CF" />
          <rect x="92" y="228" width="70" height="8" rx="4" fill="#E0E0E0" />
          <rect x="204" y="214" width="118" height="36" rx="18" fill="#100382" stroke="#E0E0E0" strokeOpacity="0.28" />
          <rect x="228" y="228" width="70" height="8" rx="4" fill="#E0E0E0" opacity="0.88" />
          <rect x="68" y="268" width="248" height="14" rx="7" fill="#E0E0E0" opacity="0.22" />
          <rect x="68" y="268" width="164" height="14" rx="7" fill="#0421CF" />
        </svg>
      );
  }
}
