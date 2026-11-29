import React from 'react';

/**
 * HidingBox - Cardboard box with vacant and occupied states.
 * In occupied state, kitten head peeks OVER the box back and UNDER the box front flap.
 * 
 * Props:
 * - state: 'vacant' | 'occupied' (default 'vacant')
 * - catName: optional kitten name for aria-label
 * - onClick: click handler
 * - className: optional classes
 */
export default function HidingBox({
  state = 'vacant',
  catName,
  onClick,
  className = '',
}) {
  const isOccupied = state === 'occupied';
  const displayName = catName && catName.trim() ? catName.trim() : 'Kitten';

  // Soft palette tokens
  const BOX_OUTER = '#D28B47';
  const BOX_INNER = '#B57032';
  const BOX_DARK = '#7A461A';
  const GINGER = '#E9AE72';
  const CREAM = '#F7F1E5';
  const PINK = '#DDA5AF';
  const COCOA = '#51453D';
  const TABBY = '#C87F42';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label={isOccupied ? `${displayName} hiding in cardboard box` : 'Hiding box, vacant'}
      title={isOccupied ? `${displayName} is peeking out!` : 'Hiding box: vacant'}
    >
      <svg
        viewBox="0 0 120 90"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="box-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="60" cy="78" rx="52" ry="9" fill="url(#box-shadow)" />

        {/* 1. LAYER 1: BOX BACK WALL & INTERIOR */}
        {/* Back wall */}
        <path
          d="M 22 36 L 98 36 L 98 55 L 22 55 Z"
          fill={BOX_INNER}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Back flaps folded back */}
        <polygon points="22,36 34,22 86,22 98,36" fill={BOX_OUTER} stroke={COCOA} strokeWidth="2.5" strokeLinejoin="round" />

        {/* Deep cozy interior shadow */}
        <rect x="23" y="37" width="74" height="18" fill={BOX_DARK} opacity="0.65" />

        {/* 2. LAYER 2: KITTEN HEAD PEEKING (Only when occupied) */}
        {/* Rendered OVER box back, but UNDER box front flap */}
        {isOccupied && (
          <g className="box-peeking-cat">
            {/* Left Ear */}
            <polygon points="42,32 34,14 50,22" fill={GINGER} stroke={COCOA} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="41,29 37,18 48,23" fill={PINK} />

            {/* Right Ear */}
            <polygon points="78,32 86,14 70,22" fill={GINGER} stroke={COCOA} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="79,29 83,18 72,23" fill={PINK} />

            {/* Kitten Head */}
            <ellipse cx="60" cy="35" rx="22" ry="18" fill={GINGER} stroke={COCOA} strokeWidth="3" />

            {/* Tabby forehead stripes */}
            <path d="M 60 22 L 60 27" stroke={TABBY} strokeWidth="2" strokeLinecap="round" />
            <path d="M 54 24 Q 56 27 55 30" stroke={TABBY} strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M 66 24 Q 64 27 65 30" stroke={TABBY} strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Wide curious peeking eyes */}
            <ellipse cx="51" cy="33" rx="5" ry="6" fill={COCOA} />
            <circle cx="49.5" cy="31" r="2.2" fill="#FFFFFF" />

            <ellipse cx="69" cy="33" rx="5" ry="6" fill={COCOA} />
            <circle cx="67.5" cy="31" r="2.2" fill="#FFFFFF" />

            {/* Cream muzzle */}
            <ellipse cx="60" cy="40" rx="11" ry="7" fill={CREAM} />

            {/* Pink nose */}
            <polygon points="60,39 57,36 63,36" fill={PINK} stroke={COCOA} strokeWidth="1" strokeLinejoin="round" />

            {/* Whiskers */}
            <line x1="48" y1="40" x2="32" y2="38" stroke={COCOA} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="48" y1="43" x2="34" y2="44" stroke={COCOA} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="72" y1="40" x2="88" y2="38" stroke={COCOA} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="72" y1="43" x2="86" y2="44" stroke={COCOA} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {/* 3. LAYER 3: BOX FRONT WALL & FRONT FLAP (Drawn OVER the peeking head) */}
        {/* Box front body */}
        <polygon
          points="16,48 104,48 98,78 22,78"
          fill={BOX_OUTER}
          stroke={COCOA}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Front flap angled forward */}
        <polygon
          points="16,48 24,58 96,58 104,48"
          fill={BOX_INNER}
          stroke={COCOA}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Cute decorative shipping tape / heart stamp on box */}
        <rect x="52" y="58" width="16" height="16" fill="#F4E8D6" opacity="0.65" rx="2" />
        <path
          d="M 60 64 C 58 61, 55 62, 55 65 C 55 68, 60 70, 60 71 C 60 70, 65 68, 65 65 C 65 62, 62 61, 60 64 Z"
          fill={PINK}
        />

        {/* Tucked front paws holding onto box front rim when occupied */}
        {isOccupied && (
          <g>
            <ellipse cx="44" cy="50" rx="6" ry="4.5" fill={CREAM} stroke={COCOA} strokeWidth="2.2" />
            <line x1="42" y1="48" x2="42" y2="52" stroke={COCOA} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="46" y1="48" x2="46" y2="52" stroke={COCOA} strokeWidth="1.2" strokeLinecap="round" />

            <ellipse cx="76" cy="50" rx="6" ry="4.5" fill={CREAM} stroke={COCOA} strokeWidth="2.2" />
            <line x1="74" y1="48" x2="74" y2="52" stroke={COCOA} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="78" y1="48" x2="78" y2="52" stroke={COCOA} strokeWidth="1.2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </button>
  );
}
