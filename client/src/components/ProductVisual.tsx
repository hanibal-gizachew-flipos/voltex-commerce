import { useId } from 'react';
import type { VisualType } from '../types';

export function ProductVisual({
  type,
  className = 'w-full h-full',
}: {
  type: VisualType;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const glowId = `glow-${type}-${uid}`;
  const darkMetalId = `darkMetal-${uid}`;
  const steelId = `steel-${uid}`;
  const voltId = `voltMetal-${uid}`;
  const carbonId = `carbon-${uid}`;

  return (
    <svg
      viewBox="0 0 340 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#FFD400" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#FFD400" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFD400" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={darkMetalId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#52525B" />
          <stop offset="35%" stopColor="#27272A" />
          <stop offset="75%" stopColor="#141418" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>

        <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A1A1AA" />
          <stop offset="40%" stopColor="#3F3F46" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>

        <linearGradient id={voltId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5A8" />
          <stop offset="45%" stopColor="#FFD400" />
          <stop offset="100%" stopColor="#9A7200" />
        </linearGradient>

        <pattern id={carbonId} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#141418" />
          <rect width="4" height="4" fill="#1F1F24" />
          <rect x="4" y="4" width="4" height="4" fill="#1F1F24" />
        </pattern>
      </defs>

      {/* Studio Floor & Atmospheric Glow */}
      <circle cx="170" cy="132" r="115" fill={`url(#${glowId})`} />
      <circle cx="170" cy="132" r="92" stroke="#FFD400" strokeOpacity="0.12" strokeDasharray="4 6" />
      <ellipse cx="170" cy="236" rx="82" ry="12" fill="#000000" fillOpacity="0.65" />

      {type === 'headphones' && (
        <g>
          {/* Outer Titanium Arch */}
          <path
            d="M84 142 C84 74 122 38 170 38 C218 38 256 74 256 142"
            stroke={`url(#${darkMetalId})`}
            strokeWidth="18"
            strokeLinecap="round"
          />
          {/* Specular Top Rim */}
          <path
            d="M94 132 C94 74 128 46 170 46 C212 46 246 74 246 132"
            stroke={`url(#${steelId})`}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Inner Volt Cushion Seam */}
          <path
            d="M118 52 Q170 36 222 52"
            stroke="#FFD400"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Hinges */}
          <rect x="74" y="108" width="12" height="24" rx="4" fill={`url(#${steelId})`} />
          <rect x="254" y="108" width="12" height="24" rx="4" fill={`url(#${steelId})`} />
          {/* Memory Foam Ear Pads */}
          <rect x="88" y="124" width="18" height="76" rx="9" fill="#09090B" stroke="#27272A" strokeWidth="2" />
          <rect x="234" y="124" width="18" height="76" rx="9" fill="#09090B" stroke="#27272A" strokeWidth="2" />
          {/* Milled Carbon Cups */}
          <rect x="54" y="118" width="40" height="86" rx="20" fill={`url(#${carbonId})`} stroke="#52525B" strokeWidth="2.5" />
          <rect x="246" y="118" width="40" height="86" rx="20" fill={`url(#${carbonId})`} stroke="#52525B" strokeWidth="2.5" />
          {/* Acoustic Turbine Rings */}
          <circle cx="72" cy="161" r="16" fill={`url(#${darkMetalId})`} stroke="#FFD400" strokeWidth="2.5" />
          <circle cx="72" cy="161" r="8" fill={`url(#${voltId})`} />
          <circle cx="268" cy="161" r="16" fill={`url(#${darkMetalId})`} stroke="#FFD400" strokeWidth="2.5" />
          <circle cx="268" cy="161" r="8" fill={`url(#${voltId})`} />
        </g>
      )}

      {type === 'keyboard' && (
        <g transform="rotate(-14 170 135)">
          {/* 3D Extruded Aluminum Side */}
          <rect x="44" y="92" width="252" height="106" rx="14" fill="#09090B" stroke="#3F3F46" strokeWidth="2" />
          <rect x="44" y="82" width="252" height="102" rx="14" fill={`url(#${darkMetalId})`} stroke="#71717A" strokeWidth="2" />
          {/* Recessed Keybed */}
          <rect x="55" y="92" width="230" height="82" rx="8" fill="#050507" stroke="#27272A" />
          {/* Realistic Keycap Rows with 3D Lip */}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => {
              const isSpace = row === 3 && col === 3;
              if (row === 3 && (col === 4 || col === 5)) return null;
              const isVolt =
                (row === 0 && col === 0) ||
                (row === 3 && col === 9) ||
                (row === 2 && col === 0);
              return (
                <g key={`${row}-${col}`}>
                  <rect
                    x={62 + col * 21.5}
                    y={100 + row * 17}
                    width={isSpace ? 60 : 18}
                    height="13"
                    rx="2.5"
                    fill={isVolt ? `url(#${voltId})` : '#27272A'}
                    stroke={isVolt ? '#FFF08A' : '#3F3F46'}
                    strokeWidth="0.8"
                  />
                </g>
              );
            })
          )}
          {/* Rotary CNC Dial */}
          <circle cx="272" cy="108" r="10" fill={`url(#${steelId})`} stroke="#FFD400" strokeWidth="2" />
          <line x1="272" y1="108" x2="278" y2="103" stroke="#FFD400" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {type === 'watch' && (
        <g>
          {/* Perforated Fluoroelastomer Band */}
          <rect x="140" y="24" width="60" height="214" rx="14" fill={`url(#${carbonId})`} stroke="#3F3F46" strokeWidth="2" />
          {[42, 56, 200, 214].map((y) => (
            <circle key={y} cx="170" cy={y} r="3.5" fill="#050507" stroke="#3F3F46" />
          ))}
          {/* Grade-5 Titanium Bezel */}
          <rect x="116" y="70" width="108" height="124" rx="28" fill={`url(#${steelId})`} stroke="#71717A" strokeWidth="2" />
          <rect x="122" y="76" width="96" height="112" rx="24" fill={`url(#${darkMetalId})`} stroke="#FFD400" strokeWidth="2.5" />
          {/* Tactile Crown & Action Button */}
          <rect x="224" y="104" width="10" height="24" rx="4" fill={`url(#${voltId})`} />
          <rect x="222" y="140" width="7" height="18" rx="3" fill="#52525B" />
          {/* Sapphire AMOLED Face */}
          <rect x="130" y="84" width="80" height="96" rx="18" fill="#040406" />
          <circle cx="170" cy="132" r="30" stroke="#1F1F24" strokeWidth="5" />
          <path d="M170 102 A30 30 0 1 1 142 144" stroke="#FFD400" strokeWidth="5" strokeLinecap="round" />
          <text x="170" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="bold" fontFamily="monospace">
            10:42
          </text>
          <text x="170" y="150" textAnchor="middle" fill="#FFD400" fontSize="7" fontFamily="monospace">
            98% SOLAR
          </text>
          {/* Glass Reflection */}
          <path d="M136 92 L176 92 L144 134 L136 122 Z" fill="#FFFFFF" fillOpacity="0.08" />
        </g>
      )}

      {type === 'speaker' && (
        <g>
          {/* Architectural Cylinder */}
          <rect x="108" y="34" width="124" height="184" rx="32" fill={`url(#${darkMetalId})`} stroke="#52525B" strokeWidth="2.5" />
          {/* Acoustic Mesh */}
          <rect x="116" y="84" width="108" height="122" rx="22" fill={`url(#${carbonId})`} />
          {/* Top Waveguide Halo */}
          <ellipse cx="170" cy="56" rx="50" ry="14" fill="#09090B" stroke="#FFD400" strokeWidth="3" />
          <ellipse cx="170" cy="56" rx="26" ry="7" fill={`url(#${voltId})`} />
          {/* Sub-Woofer Driver */}
          <circle cx="170" cy="136" r="38" fill="#050507" stroke="#52525B" strokeWidth="2.5" />
          <circle cx="170" cy="136" r="26" stroke="#FFD400" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="170" cy="136" r="14" fill={`url(#${voltId})`} />
          {/* Passive Radiator */}
          <circle cx="170" cy="192" r="11" fill="#09090B" stroke="#3F3F46" strokeWidth="2" />
        </g>
      )}

      {type === 'mouse' && (
        <g transform="rotate(15 170 135)">
          {/* Ergonomic Carbon Shell */}
          <rect x="116" y="42" width="108" height="176" rx="54" fill={`url(#${carbonId})`} stroke="#71717A" strokeWidth="2.5" />
          <path d="M118 112 Q170 124 222 112" stroke="#09090B" strokeWidth="4" />
          <line x1="170" y1="42" x2="170" y2="118" stroke="#09090B" strokeWidth="4" />
          {/* Machined Scroll Wheel */}
          <rect x="162" y="66" width="16" height="36" rx="8" fill={`url(#${voltId})`} stroke="#09090B" strokeWidth="2" />
          {/* Side Thumb Buttons */}
          <rect x="111" y="106" width="5" height="24" rx="2.5" fill="#FFD400" />
          <rect x="111" y="136" width="5" height="20" rx="2.5" fill="#52525B" />
          {/* Underglow Tail */}
          <path d="M132 184 Q170 202 208 184" stroke="#FFD400" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {type === 'lamp' && (
        <g>
          {/* Qi2 Charging Base */}
          <ellipse cx="160" cy="208" rx="68" ry="16" fill="#09090B" stroke="#3F3F46" strokeWidth="2" />
          <ellipse cx="160" cy="203" rx="64" ry="14" fill={`url(#${darkMetalId})`} stroke="#52525B" strokeWidth="1.5" />
          <circle cx="184" cy="203" r="10" stroke="#FFD400" strokeWidth="2" strokeDasharray="4 2" />
          {/* Cantilever Arm */}
          <path d="M126 200 L98 92 L222 64" stroke={`url(#${steelId})`} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="98" cy="92" r="8" fill={`url(#${voltId})`} />
          {/* Light Bar & Volumetric Cone */}
          <rect x="176" y="54" width="84" height="16" rx="8" transform="rotate(-13 176 54)" fill={`url(#${darkMetalId})`} stroke="#FFD400" strokeWidth="2" />
          <polygon points="184,74 256,56 286,184 148,184" fill="#FFD400" fillOpacity="0.14" />
        </g>
      )}

      {type === 'jacket' && (
        <g>
          <path
            d="M116 48 L170 36 L224 48 L266 116 L236 134 L216 94 L216 212 L124 212 L124 94 L104 134 L74 116 Z"
            fill={`url(#${carbonId})`}
            stroke="#71717A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* High Collar */}
          <path d="M138 42 L170 58 L202 42 L192 28 L148 28 Z" fill={`url(#${darkMetalId})`} stroke="#FFD400" strokeWidth="1.5" />
          {/* Waterproof Zip & Fidlock Straps */}
          <line x1="170" y1="58" x2="170" y2="212" stroke="#FFD400" strokeWidth="3.5" />
          <rect x="134" y="114" width="24" height="7" rx="2" fill="#FFD400" />
          <rect x="182" y="142" width="24" height="7" rx="2" fill="#FFD400" />
          <line x1="132" y1="184" x2="156" y2="184" stroke="#71717A" strokeWidth="2" />
        </g>
      )}

      {type === 'charger' && (
        <g>
          {/* 3D GaN Block */}
          <rect x="92" y="64" width="156" height="136" rx="20" fill={`url(#${darkMetalId})`} stroke="#71717A" strokeWidth="2.5" />
          {/* Telemetry OLED Screen */}
          <rect x="112" y="84" width="116" height="52" rx="10" fill="#040406" stroke="#FFD400" strokeWidth="2" />
          <text x="170" y="114" textAnchor="middle" fill="#FFD400" fontSize="23" fontWeight="bold" fontFamily="monospace">
            160.0W
          </text>
          <text x="170" y="129" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="monospace">
            PD 3.1 // ACTIVE
          </text>
          {/* 4 Illuminated Ports */}
          {[0, 1, 2, 3].map((p) => (
            <g key={p}>
              <rect x={112 + p * 31} y="156" width="22" height="10" rx="4" fill="#09090B" stroke="#FFD400" strokeWidth="1.5" />
              <rect x={116 + p * 31} y="159" width="14" height="4" rx="2" fill="#FFD400" />
            </g>
          ))}
        </g>
      )}

      {type === 'glasses' && (
        <g>
          {/* Temple Arms */}
          <line x1="56" y1="106" x2="88" y2="76" stroke="#52525B" strokeWidth="8" strokeLinecap="round" />
          <line x1="284" y1="106" x2="252" y2="76" stroke="#52525B" strokeWidth="8" strokeLinecap="round" />
          {/* Spatial Visor Frame */}
          <path d="M48 102 L292 102 L274 160 L192 160 L170 136 L148 160 L66 160 Z" fill={`url(#${darkMetalId})`} stroke="#FFD400" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Dual Micro-OLED Lenses */}
          <path d="M64 112 L156 112 L144 150 L74 150 Z" fill="#040406" stroke="#3F3F46" />
          <path d="M184 112 L276 112 L266 150 L196 150 Z" fill="#040406" stroke="#3F3F46" />
          {/* HUD Reflection Streaks */}
          <line x1="82" y1="120" x2="114" y2="142" stroke="#FFD400" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="204" y1="120" x2="236" y2="142" stroke="#FFD400" strokeOpacity="0.65" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {type === 'backpack' && (
        <g>
          <path d="M138 52 C138 32 202 32 202 52" stroke="#FFD400" strokeWidth="7" strokeLinecap="round" />
          <rect x="96" y="54" width="148" height="162" rx="32" fill={`url(#${carbonId})`} stroke="#71717A" strokeWidth="2.5" />
          <rect x="114" y="124" width="112" height="72" rx="16" fill={`url(#${darkMetalId})`} stroke="#52525B" strokeWidth="2" />
          {/* AquaGuard Yellow Zipper Seam */}
          <line x1="116" y1="98" x2="224" y2="98" stroke="#FFD400" strokeWidth="4.5" strokeLinecap="round" />
          {/* Fidlock Buckle */}
          <rect x="156" y="138" width="28" height="12" rx="3" fill={`url(#${voltId})`} />
        </g>
      )}

      {type === 'flask' && (
        <g>
          {/* Machined Cap + Loop */}
          <path d="M150 38 C150 24 190 24 190 38" stroke="#71717A" strokeWidth="5" strokeLinecap="round" />
          <rect x="142" y="38" width="56" height="26" rx="7" fill={`url(#${voltId})`} stroke="#09090B" strokeWidth="2" />
          {/* Titanium Cylinder */}
          <rect x="122" y="64" width="96" height="156" rx="26" fill={`url(#${darkMetalId})`} stroke="#71717A" strokeWidth="2.5" />
          <rect x="122" y="118" width="96" height="20" fill="#FFD400" />
          <text x="170" y="132" textAnchor="middle" fill="#09090B" fontSize="11" fontWeight="bold" fontFamily="monospace">
            VOLTEX TI
          </text>
          {/* Specular Reflection Strip */}
          <line x1="138" y1="78" x2="138" y2="202" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {type === 'case' && (
        <g>
          {/* Aramid Weave Body */}
          <rect x="112" y="38" width="116" height="190" rx="24" fill={`url(#${carbonId})`} stroke="#71717A" strokeWidth="2.5" />
          {/* Machined Yellow Camera Bezel */}
          <rect x="124" y="50" width="46" height="46" rx="12" fill="#09090B" stroke="#FFD400" strokeWidth="3" />
          <circle cx="138" cy="64" r="7.5" fill="#18181B" stroke="#52525B" strokeWidth="1.5" />
          <circle cx="156" cy="82" r="7.5" fill="#18181B" stroke="#52525B" strokeWidth="1.5" />
          {/* N52 MagSafe Array */}
          <circle cx="170" cy="146" r="28" stroke="#FFD400" strokeWidth="3.5" strokeDasharray="10 5" />
          <line x1="170" y1="180" x2="170" y2="196" stroke="#FFD400" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}