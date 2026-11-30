import { useId } from 'react';

export function IsometricCube3D({ className = 'w-28 h-28' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 180 180" fill="none" className={className}>
      <defs>
        <linearGradient id={`top-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF29A" />
          <stop offset="100%" stopColor="#FFD400" />
        </linearGradient>
        <linearGradient id={`left-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <linearGradient id={`right-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="100%" stopColor="#141418" />
        </linearGradient>
      </defs>
      {/* Ambient shadow */}
      <ellipse cx="90" cy="162" rx="46" ry="8" fill="#000" fillOpacity="0.45" />
      {/* Top Yellow Face */}
      <polygon points="90,22 150,54 90,86 30,54" fill={`url(#top-${uid})`} stroke="#09090B" strokeWidth="2" />
      {/* Left Obsidian Face */}
      <polygon points="30,54 90,86 90,148 30,116" fill={`url(#left-${uid})`} stroke="#3F3F46" strokeWidth="1.5" />
      {/* Right Metallic Face */}
      <polygon points="150,54 90,86 90,148 150,116" fill={`url(#right-${uid})`} stroke="#52525B" strokeWidth="1.5" />
      {/* Inner Circuit Accents */}
      <polyline points="46,78 68,90 68,122" stroke="#FFD400" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="68" cy="124" r="3.5" fill="#FFD400" />
      <polyline points="134,78 112,90 112,118" stroke="#FFD400" strokeWidth="2" strokeDasharray="4 4" />
      <polygon points="90,38 122,54 90,70 58,54" fill="#09090B" fillOpacity="0.22" />
    </svg>
  );
}

export function CyberCircuitBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 320"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M0 70 H260 L310 120 H540 L590 70 H920 L980 130 H1200"
        stroke="#FFD400"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />
      <path
        d="M0 240 H180 L230 190 H490 L530 230 H840 L890 180 H1200"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="1.2"
      />
      <circle cx="310" cy="120" r="4.5" fill="#FFD400" fillOpacity="0.7" />
      <circle cx="590" cy="70" r="4.5" fill="#FFD400" fillOpacity="0.7" />
      <circle cx="890" cy="180" r="4" fill="#FFFFFF" fillOpacity="0.4" />
      <rect x="405" y="112" width="16" height="16" stroke="#FFD400" strokeOpacity="0.4" />
      <rect x="745" y="62" width="16" height="16" stroke="#FFD400" strokeOpacity="0.4" />
    </svg>
  );
}

export function TechWaveDivider({
  flip = false,
  topColor = '#09090B',
  bottomColor = '#FFFFFF',
}: {
  flip?: boolean;
  topColor?: string;
  bottomColor?: string;
}) {
  return (
    <div
      style={{ backgroundColor: topColor }}
      className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}
    >
      <svg viewBox="0 0 1440 90" fill="none" className="w-full h-12 sm:h-16 block" preserveAspectRatio="none">
        <path
          d="M0 16 L460 16 L510 62 L930 62 L980 16 L1440 16 L1440 90 L0 90 Z"
          fill={bottomColor}
        />
        <path
          d="M0 16 L460 16 L510 62 L930 62 L980 16 L1440 16"
          stroke="#FFD400"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}

export function HardwareAnatomySVG({ className = 'w-full h-full' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 540 420" fill="none" className={className}>
      <defs>
        <radialGradient id={`core-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD400" stopOpacity="0.4" />
          <stop offset="65%" stopColor="#FFD400" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFD400" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`metal-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="50%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
      </defs>

      {/* Telemetry Target Rings */}
      <circle cx="270" cy="210" r="180" fill={`url(#core-glow-${uid})`} />
      <circle cx="270" cy="210" r="165" stroke="#27272A" strokeWidth="1" strokeDasharray="6 6" />
      <circle cx="270" cy="210" r="132" stroke="#FFD400" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="18 8" />

      {/* Isometric Exploded Layer 1 (Top Acoustic Shield) */}
      <g className="animate-float-slow">
        <polygon points="270,56 382,110 270,164 158,110" fill={`url(#metal-${uid})`} stroke="#FFD400" strokeWidth="2" />
        <polygon points="270,74 344,110 270,146 196,110" fill="#09090B" stroke="#3F3F46" strokeWidth="1.5" />
        <ellipse cx="270" cy="110" rx="34" ry="16" fill="#FFD400" fillOpacity="0.9" />
      </g>

      {/* Isometric Exploded Layer 2 (Magnetic PCB Core) */}
      <g>
        <polygon points="270,152 382,206 270,260 158,206" fill="#141418" stroke="#52525B" strokeWidth="2" />
        <polygon points="270,166 346,206 270,244 194,206" fill="#09090B" stroke="#FFD400" strokeWidth="1.5" />
        <polyline points="212,206 250,206 270,192 315,214" stroke="#FFD400" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="270" cy="192" r="5" fill="#FFD400" />
        <circle cx="315" cy="214" r="4" fill="#FFFFFF" />
      </g>

      {/* Isometric Exploded Layer 3 (Forged Chassis Base) */}
      <g>
        <polygon points="270,248 382,302 270,356 158,302" fill={`url(#metal-${uid})`} stroke="#52525B" strokeWidth="2" />
        <polygon points="158,302 270,356 270,374 158,320" fill="#09090B" stroke="#3F3F46" strokeWidth="1.5" />
        <polygon points="382,302 270,356 270,374 382,320" fill="#27272A" stroke="#3F3F46" strokeWidth="1.5" />
      </g>

      {/* Callout Telemetry Lines */}
      <g fontFamily="monospace" fontSize="11">
        <polyline points="365,102 425,74 495,74" stroke="#FFD400" strokeWidth="1.5" />
        <circle cx="365" cy="102" r="3.5" fill="#FFD400" />
        <text x="428" y="66" fill="#FFD400" fontWeight="bold">45MM BERYLLIUM</text>

        <polyline points="175,206 112,206 38,206" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="175" cy="206" r="3.5" fill="#FFFFFF" />
        <text x="38" y="196" fill="#E4E4E7" fontWeight="bold">8000HZ PCB</text>

        <polyline points="355,318 418,348 498,348" stroke="#FFD400" strokeWidth="1.5" />
        <circle cx="355" cy="318" r="3.5" fill="#FFD400" />
        <text x="418" y="340" fill="#FFD400" fontWeight="bold">CNC CHASSIS</text>
      </g>
    </svg>
  );
}