import React from 'react';

/**
 * ScratchingPost - Sturdy wooden base with vertical sisal rope post and scratch grooves.
 * 
 * Props:
 * - onClick: click handler
 * - className: optional classes
 */
export default function ScratchingPost({
  onClick,
  className = '',
}) {
  // Soft palette tokens
  const WOOD = '#EBDCCB';
  const WOOD_DARK = '#CDB9A4';
  const SISAL = '#F4E8D6';
  const SISAL_SHADOW = '#D9C5AB';
  const COCOA = '#51453D';
  const SAGE = '#8FAF98';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label="Scratching post"
      title="Scratching post"
    >
      <svg
        viewBox="0 0 90 125"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="post-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="45" cy="116" rx="40" ry="8" fill="url(#post-shadow)" />

        {/* Sturdy base platform */}
        <path
          d="M 12 104 L 16 114 C 18 118, 30 119, 45 119 C 60 119, 72 118, 74 114 L 78 104 Z"
          fill={WOOD_DARK}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <ellipse
          cx="45"
          cy="104"
          rx="33"
          ry="10"
          fill={WOOD}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Sisal column body */}
        <rect
          x="32"
          y="26"
          width="26"
          height="78"
          fill={SISAL}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Sisal rope wound coil grooves */}
        {[34, 42, 50, 58, 66, 74, 82, 90, 98].map((y) => (
          <path
            key={y}
            d={`M 33 ${y} Q 45 ${y + 3} 57 ${y}`}
            fill="none"
            stroke={SISAL_SHADOW}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}

        {/* Realistic scratch grooves and fray marks */}
        <path d="M 37 46 L 36 62" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        <path d="M 40 50 L 41 68" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        <path d="M 52 54 L 53 72" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        <path d="M 48 64 L 47 78" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />

        {/* Soft sisal fibers fraying outward */}
        <path d="M 32 58 Q 28 56 31 54" stroke={COCOA} strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.6" />
        <path d="M 58 66 Q 62 64 59 62" stroke={COCOA} strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.6" />

        {/* Cute carpet cap on top */}
        <ellipse
          cx="45"
          cy="26"
          rx="17"
          ry="6"
          fill={SAGE}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Little dangling teaser ball */}
        <path
          d="M 56 26 Q 66 36 62 48"
          fill="none"
          stroke={COCOA}
          strokeWidth="1.6"
          strokeDasharray="2 2"
        />
        <circle cx="62" cy="50" r="5" fill="#E9AE72" stroke={COCOA} strokeWidth="1.8" />
      </svg>
    </button>
  );
}
