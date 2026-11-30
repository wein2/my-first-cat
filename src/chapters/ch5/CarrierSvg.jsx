import React from 'react';
import Kitten from '../../cat/Kitten.jsx';

/**
 * CarrierSvg - Three-layer pastel pet carrier for Chapter 5 carrier preparation:
 *  1) Layer 1 (z-10): Carrier back shell, interior cavity, and soft blanket (step 1+).
 *  2) Layer 2 (z-20): Kitten — sits beside carrier before step 2; sits inside carrier
 *     on the blanket from step 2 onward (scaled to fit doorway).
 *  3) Layer 3 (z-30): Carrier front housing frame (masked doorway cutout), wire grille
 *     door (open before step 3, closed in front of kitten on step 3), and latch.
 */
export default function CarrierSvg({
  hasBlanket = false,
  hasKitten = false,
  isLatched = false,
  kittenSize = 138,
}) {
  const SKY = '#91AEC6';
  const SKY_DARK = '#7695AF';
  const CREAM = '#F7F1E5';
  const SAGE = '#8FAF98';
  const GINGER = '#E9AE72';
  const COCOA = '#51453D';

  const scaleFactor = kittenSize / 138;
  const outsideWidthPct = Math.round(34 * scaleFactor * 10) / 10;
  const insideWidthPct = Math.round(28.5 * scaleFactor * 10) / 10;

  return (
    <div
      className="relative w-full max-w-[330px] mx-auto aspect-[300/184] select-none"
      aria-label="Cat carrier preparation scene"
    >
      {/* LAYER 1 (Back): Floor shadows, handle, carrier back shell, dark cavity, and blanket */}
      <svg
        viewBox="0 0 300 184"
        className="absolute inset-0 w-full h-full z-10 overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Floor shadows */}
        <ellipse cx="196" cy="170" rx="86" ry="9" fill={COCOA} opacity="0.16" />
        {!hasKitten && <ellipse cx="52" cy="170" rx="38" ry="7" fill={COCOA} opacity="0.14" />}

        {/* Top carrying handle */}
        <path d="M 168 32 C 168 14, 224 14, 224 32" fill="none" stroke={COCOA} strokeWidth="6" strokeLinecap="round" />
        <path d="M 168 32 C 168 16, 224 16, 224 32" fill="none" stroke={GINGER} strokeWidth="3" strokeLinecap="round" />

        {/* Carrier back shell & deep interior cavity */}
        <path
          d="M 110 90 C 112 42, 140 30, 196 30 C 252 30, 280 42, 282 90 L 274 160 C 272 165, 260 167, 196 167 C 132 167, 120 165, 118 160 Z"
          fill="#3D322C"
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="138" y="48" width="116" height="106" rx="16" fill="#54463E" />

        {/* Step 1: Familiar soft blanket inside the carrier cavity */}
        {hasBlanket && (
          <g data-testid="carrier-blanket">
            <path
              d="M 142 133 C 156 123, 236 123, 250 133 L 248 149 C 232 153, 160 153, 144 149 Z"
              fill={SAGE}
              stroke={COCOA}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d="M 154 136 Q 196 130 238 136" fill="none" stroke={CREAM} strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          </g>
        )}
      </svg>

      {/* LAYER 2 (Middle): Kitten — beside carrier before step 2; inside carrier from step 2 onward */}
      <div
        data-carrier-kitten={hasKitten ? 'inside' : 'outside'}
        className="absolute z-20 pointer-events-none flex items-center justify-center transition-all duration-300 motion-reduce:transition-none"
        style={
          hasKitten
            ? {
                left: '65.3%',
                top: '56%',
                width: `${insideWidthPct}%`,
                aspectRatio: '1 / 1',
                transform: 'translate(-50%, -50%)',
              }
            : {
                left: '17.5%',
                top: '92%',
                width: `${outsideWidthPct}%`,
                aspectRatio: '1 / 1',
                transform: 'translate(-50%, -92%)',
              }
        }
      >
        <Kitten
          behavior={isLatched ? 'happy' : 'idle'}
          size="100%"
          className="w-full h-full"
        />
      </div>

      {/* LAYER 3 (Front): Carrier front housing frame (transparent doorway mask), grille door & latch */}
      <svg
        viewBox="0 0 300 184"
        className="absolute inset-0 w-full h-full z-30 pointer-events-none overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <mask id="carrier-doorway-mask">
            <rect x="0" y="0" width="300" height="184" fill="#FFFFFF" />
            <rect x="144" y="54" width="104" height="96" rx="14" fill="#000000" />
          </mask>
        </defs>

        {/* Masked Front Shell: solid around doorway, transparent inside doorway (x=144..248, y=54..150) */}
        <g mask="url(#carrier-doorway-mask)">
          <path d="M 110 90 C 112 42, 140 30, 196 30 C 252 30, 280 42, 282 90 Z" fill={SKY} />
          <path d="M 106 90 L 286 90 L 274 160 C 272 165, 260 167, 196 167 C 132 167, 120 165, 118 160 Z" fill={CREAM} />
        </g>

        {/* Mid-seam bumper bands on left and right pillars */}
        <rect x="104" y="85" width="40" height="10" rx="4" fill={SKY_DARK} stroke={COCOA} strokeWidth="2.8" />
        <rect x="248" y="85" width="40" height="10" rx="4" fill={SKY_DARK} stroke={COCOA} strokeWidth="2.8" />

        {/* Side ventilation slots */}
        <g stroke={COCOA} strokeWidth="2.4" strokeLinecap="round" opacity="0.55">
          <line x1="120" y1="58" x2="132" y2="58" />
          <line x1="117" y1="68" x2="131" y2="68" />
          <line x1="260" y1="58" x2="272" y2="58" />
          <line x1="261" y1="68" x2="275" y2="68" />
        </g>

        {/* Outer shell outline & doorway bezel */}
        <path
          d="M 110 90 C 112 42, 140 30, 196 30 C 252 30, 280 42, 282 90 L 274 160 C 272 165, 260 167, 196 167 C 132 167, 120 165, 118 160 Z"
          fill="none"
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="144" y="54" width="104" height="96" rx="14" fill="none" stroke={COCOA} strokeWidth="3.5" />

        {isLatched ? (
          /* Step 3: Closed wire grille door drawn IN FRONT of kitten + locked latch */
          <g data-testid="carrier-door-closed">
            <rect x="146" y="56" width="100" height="92" rx="12" fill="none" stroke={COCOA} strokeWidth="2.8" />
            {[163, 180, 196, 212, 229].map((xPos) => (
              <line key={xPos} x1={xPos} y1="58" x2={xPos} y2="146" stroke={CREAM} strokeWidth="2.8" strokeLinecap="round" />
            ))}
            {[163, 180, 196, 212, 229].map((xPos) => (
              <line key={`s-${xPos}`} x1={xPos} y1="58" x2={xPos} y2="146" stroke={COCOA} strokeWidth="1" opacity="0.45" />
            ))}
            <line x1="148" y1="86" x2="244" y2="86" stroke={CREAM} strokeWidth="2.8" />
            <line x1="148" y1="118" x2="244" y2="118" stroke={CREAM} strokeWidth="2.8" />

            {/* Locked Latch Plate + Padlock */}
            <rect x="236" y="90" width="24" height="24" rx="7" fill={SAGE} stroke={COCOA} strokeWidth="3" />
            <path d="M 244 100 V 97 A 4 4 0 0 1 252 97 V 100" fill="none" stroke={COCOA} strokeWidth="2.2" strokeLinecap="round" />
            <rect x="242" y="100" width="12" height="9" rx="2.5" fill={CREAM} stroke={COCOA} strokeWidth="2" />
            <circle cx="248" cy="104.5" r="1.4" fill={COCOA} />
          </g>
        ) : (
          /* Steps 0-2: Open wire grille door swung outward + unlocked clip */
          <g data-testid="carrier-door-open" opacity="0.92">
            <path d="M 144 56 L 114 64 L 114 140 L 144 148 Z" fill="#FFFFFF" fillOpacity="0.18" stroke={COCOA} strokeWidth="3" strokeLinejoin="round" />
            <line x1="124" y1="62" x2="124" y2="142" stroke={COCOA} strokeWidth="2" />
            <line x1="134" y1="59" x2="134" y2="145" stroke={COCOA} strokeWidth="2" />
            <line x1="115" y1="90" x2="143" y2="90" stroke={COCOA} strokeWidth="2" />
            <line x1="115" y1="118" x2="143" y2="118" stroke={COCOA} strokeWidth="2" />
            <rect x="242" y="94" width="12" height="16" rx="4" fill={GINGER} stroke={COCOA} strokeWidth="2.5" />
          </g>
        )}
      </svg>
    </div>
  );
}
