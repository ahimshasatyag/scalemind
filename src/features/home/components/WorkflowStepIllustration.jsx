export function WorkflowStepIllustration({ variant, title }) {
  switch (variant) {
    case 'consultation':
      return (
        <svg
          viewBox="0 0 560 360"
          className="size-full"
          role="img"
          aria-label={`Ilustrasi ${title}`}
        >
          <rect width="560" height="360" rx="18" fill="#080808" />
          <circle cx="430" cy="74" r="110" fill="#100382" opacity="0.45" />
          <circle cx="135" cy="295" r="95" fill="#0421CF" opacity="0.22" />

          {/* Meeting frame */}
          <rect
            x="48"
            y="44"
            width="464"
            height="272"
            rx="16"
            fill="#101018"
            stroke="#E0E0E0"
            strokeOpacity="0.16"
          />

          {/* Left participant brief panel */}
          <rect x="74" y="72" width="176" height="216" rx="12" fill="#100382" opacity="0.55" />
          <circle cx="162" cy="134" r="28" fill="#0421CF" />
          <path
            d="M120 210c8-24 24-36 42-36s34 12 42 36"
            fill="none"
            stroke="#E0E0E0"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect x="108" y="236" width="108" height="10" rx="5" fill="#E0E0E0" opacity="0.85" />
          <rect x="128" y="256" width="68" height="8" rx="4" fill="#E0E0E0" opacity="0.4" />

          {/* Right chat / requirement bubbles */}
          <rect x="274" y="76" width="212" height="58" rx="12" fill="#181826" stroke="#E0E0E0" strokeOpacity="0.14" />
          <rect x="292" y="94" width="118" height="10" rx="5" fill="#E0E0E0" opacity="0.9" />
          <rect x="292" y="112" width="160" height="8" rx="4" fill="#E0E0E0" opacity="0.45" />

          <rect x="304" y="150" width="182" height="62" rx="12" fill="#0421CF" />
          <rect x="322" y="168" width="126" height="10" rx="5" fill="#E0E0E0" />
          <rect x="322" y="186" width="96" height="8" rx="4" fill="#E0E0E0" opacity="0.72" />

          <rect x="274" y="228" width="212" height="58" rx="12" fill="#181826" stroke="#0421CF" strokeOpacity="0.55" />
          <circle cx="298" cy="257" r="10" fill="#0421CF" />
          <path d="M294 257l3 3 6-6" fill="none" stroke="#E0E0E0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="320" y="248" width="136" height="9" rx="4.5" fill="#E0E0E0" opacity="0.9" />
          <rect x="320" y="264" width="92" height="7" rx="3.5" fill="#E0E0E0" opacity="0.45" />
        </svg>
      );

    case 'proposal':
      return (
        <svg
          viewBox="0 0 560 360"
          className="size-full"
          role="img"
          aria-label={`Ilustrasi ${title}`}
        >
          <rect width="560" height="360" rx="18" fill="#080808" />
          <circle cx="120" cy="84" r="115" fill="#100382" opacity="0.48" />
          <circle cx="448" cy="285" r="105" fill="#0421CF" opacity="0.26" />

          {/* Main transparent contract sheet */}
          <rect
            x="92"
            y="38"
            width="280"
            height="284"
            rx="16"
            fill="#12121D"
            stroke="#E0E0E0"
            strokeOpacity="0.18"
          />
          <rect x="120" y="66" width="94" height="12" rx="6" fill="#0421CF" />
          <rect x="120" y="92" width="210" height="10" rx="5" fill="#E0E0E0" opacity="0.9" />
          <rect x="120" y="112" width="166" height="8" rx="4" fill="#E0E0E0" opacity="0.4" />

          {/* Cost breakdown rows */}
          <rect x="120" y="142" width="224" height="34" rx="8" fill="#181828" />
          <rect x="134" y="155" width="92" height="8" rx="4" fill="#E0E0E0" opacity="0.8" />
          <rect x="282" y="155" width="48" height="8" rx="4" fill="#E0E0E0" opacity="0.9" />

          <rect x="120" y="186" width="224" height="34" rx="8" fill="#181828" />
          <rect x="134" y="199" width="110" height="8" rx="4" fill="#E0E0E0" opacity="0.8" />
          <rect x="282" y="199" width="48" height="8" rx="4" fill="#E0E0E0" opacity="0.9" />

          {/* Signature wave */}
          <line x1="120" y1="286" x2="254" y2="286" stroke="#E0E0E0" strokeOpacity="0.3" strokeWidth="2" />
          <path
            d="M128 276 C142 252, 158 286, 174 268 C186 254, 198 278, 224 266"
            fill="none"
            stroke="#E0E0E0"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Floating timeline & approval card */}
          <rect
            x="312"
            y="112"
            width="166"
            height="174"
            rx="16"
            fill="#100382"
            stroke="#E0E0E0"
            strokeOpacity="0.22"
          />
          <rect x="336" y="138" width="84" height="10" rx="5" fill="#E0E0E0" opacity="0.9" />
          <rect x="336" y="162" width="118" height="8" rx="4" fill="#E0E0E0" opacity="0.45" />
          <rect x="336" y="188" width="118" height="10" rx="5" fill="#080808" opacity="0.55" />
          <rect x="336" y="188" width="82" height="10" rx="5" fill="#0421CF" />
          <circle cx="395" cy="242" r="22" fill="#0421CF" />
          <path
            d="M385 242l7 7 14-14"
            fill="none"
            stroke="#E0E0E0"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'execution':
      return (
        <svg
          viewBox="0 0 560 360"
          className="size-full"
          role="img"
          aria-label={`Ilustrasi ${title}`}
        >
          <rect width="560" height="360" rx="18" fill="#080808" />
          <circle cx="420" cy="280" r="120" fill="#100382" opacity="0.5" />
          <circle cx="150" cy="70" r="90" fill="#0421CF" opacity="0.25" />

          {/* Progress workspace card */}
          <rect
            x="48"
            y="44"
            width="464"
            height="272"
            rx="16"
            fill="#11111B"
            stroke="#E0E0E0"
            strokeOpacity="0.16"
          />

          {/* Top milestone pipeline */}
          <line x1="94" y1="106" x2="466" y2="106" stroke="#E0E0E0" strokeOpacity="0.18" strokeWidth="4" strokeLinecap="round" />
          <line x1="94" y1="106" x2="342" y2="106" stroke="#0421CF" strokeWidth="4" strokeLinecap="round" />
          <circle cx="94" cy="106" r="14" fill="#0421CF" />
          <circle cx="218" cy="106" r="14" fill="#0421CF" />
          <circle cx="342" cy="106" r="14" fill="#E0E0E0" />
          <circle cx="342" cy="106" r="6" fill="#0421CF" />
          <circle cx="466" cy="106" r="14" fill="#181828" stroke="#E0E0E0" strokeOpacity="0.3" strokeWidth="2" />

          {/* Periodic progress bars */}
          <rect x="82" y="152" width="186" height="128" rx="12" fill="#181826" />
          <rect x="102" y="174" width="92" height="9" rx="4.5" fill="#E0E0E0" opacity="0.9" />
          <rect x="102" y="198" width="146" height="10" rx="5" fill="#080808" />
          <rect x="102" y="198" width="128" height="10" rx="5" fill="#0421CF" />
          <rect x="102" y="222" width="146" height="10" rx="5" fill="#080808" />
          <rect x="102" y="222" width="102" height="10" rx="5" fill="#100382" />
          <rect x="102" y="246" width="146" height="10" rx="5" fill="#080808" />
          <rect x="102" y="246" width="76" height="10" rx="5" fill="#E0E0E0" opacity="0.7" />

          {/* Right build report summary */}
          <rect x="292" y="152" width="186" height="128" rx="12" fill="#100382" opacity="0.65" />
          <rect x="314" y="174" width="108" height="10" rx="5" fill="#E0E0E0" />
          <rect x="314" y="196" width="140" height="8" rx="4" fill="#E0E0E0" opacity="0.55" />
          <rect x="314" y="214" width="118" height="8" rx="4" fill="#E0E0E0" opacity="0.4" />
          <rect x="314" y="240" width="92" height="22" rx="11" fill="#0421CF" />
          <rect x="334" y="248" width="52" height="6" rx="3" fill="#E0E0E0" />
        </svg>
      );

    case 'handover':
    default:
      return (
        <svg
          viewBox="0 0 560 360"
          className="size-full"
          role="img"
          aria-label={`Ilustrasi ${title}`}
        >
          <rect width="560" height="360" rx="18" fill="#080808" />
          <circle cx="280" cy="180" r="136" fill="#100382" opacity="0.52" />
          <circle cx="280" cy="180" r="88" fill="#0421CF" opacity="0.28" />

          {/* Deliverable frame */}
          <rect
            x="84"
            y="54"
            width="284"
            height="252"
            rx="16"
            fill="#12121D"
            stroke="#E0E0E0"
            strokeOpacity="0.18"
          />
          <rect x="112" y="84" width="228" height="118" rx="10" fill="#100382" opacity="0.7" />
          <rect x="134" y="112" width="124" height="12" rx="6" fill="#E0E0E0" opacity="0.92" />
          <rect x="134" y="136" width="174" height="9" rx="4.5" fill="#E0E0E0" opacity="0.52" />
          <rect x="134" y="158" width="96" height="20" rx="10" fill="#0421CF" />
          <rect x="112" y="224" width="144" height="10" rx="5" fill="#E0E0E0" opacity="0.88" />
          <rect x="112" y="246" width="192" height="8" rx="4" fill="#E0E0E0" opacity="0.42" />
          <rect x="112" y="266" width="124" height="8" rx="4" fill="#E0E0E0" opacity="0.32" />

          {/* Warranty / quality shield badge */}
          <path
            d="M398 92 L468 118 V184 C468 232 436 266 398 282 C360 266 328 232 328 184 V118 Z"
            fill="#0421CF"
            stroke="#E0E0E0"
            strokeOpacity="0.35"
            strokeWidth="2.5"
          />
          <path
            d="M372 184 L390 202 L426 164"
            fill="none"
            stroke="#E0E0E0"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
