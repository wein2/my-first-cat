import React from 'react';

/**
 * CatBed - Cozy plush round donut cat bed with soft blanket.
 * 
 * Props:
 * - state: 'vacant' | 'occupied' (default 'vacant')
 * - onClick: click handler
 * - className: optional classes
 */
export default function CatBed({
  state = 'vacant',
  onClick,
  className = '',
}) {
  const isOccupied = state === 'occupied';

  // Soft palette tokens
  const GINGER = '#E9AE72';
  const GINGER_DARK = '#D28B47';
  const CREAM = '#F7F1E5';
  const SAGE = '#8FAF98';
  const COCOA = '#51453D';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label={`Cat bed, ${state}`}
      title={`Cat bed: ${state}`}
    >
      <svg
        viewBox="0 0 130 85"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="bed-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="65" cy="72" rx="58" ry="11" fill="url(#bed-shadow)" />

        {/* Outer plush bolster wall */}
        <path
          d="M 12 36 C 12 62, 34 72, 65 72 C 96 72, 118 62, 118 36 C 118 20, 96 16, 65 16 C 34 16, 12 20, 12 36 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Bolster rim depth creases */}
        <path d="M 24 50 Q 28 58 36 62" fill="none" stroke={GINGER_DARK} strokeWidth="2" strokeLinecap="round" />
        <path d="M 106 50 Q 102 58 94 62" fill="none" stroke={GINGER_DARK} strokeWidth="2" strokeLinecap="round" />

        {/* Inner cushion bed */}
        <ellipse
          cx="65"
          cy="38"
          rx="45"
          ry="19"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.5"
        />

        {/* Cushion center indent or sleep nest */}
        <ellipse
          cx="65"
          cy="39"
          rx={isOccupied ? 36 : 30}
          ry={isOccupied ? 15 : 12}
          fill={GINGER_DARK}
          opacity="0.18"
        />

        {/* Cozy draped pastel fleece blanket */}
        <path
          d="M 32 36 C 38 46, 52 50, 56 44 C 60 38, 54 32, 42 30 Z"
          fill={SAGE}
          stroke={COCOA}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Blanket dots */}
        <circle cx="42" cy="38" r="1.5" fill="#FFFFFF" opacity="0.8" />
        <circle cx="48" cy="44" r="1.5" fill="#FFFFFF" opacity="0.8" />

        {/* Front bolster highlight */}
        <path
          d="M 28 54 C 40 64, 90 64, 102 54"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </button>
  );
}
