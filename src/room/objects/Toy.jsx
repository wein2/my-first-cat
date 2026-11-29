import React from 'react';

/**
 * Toy - Interactive feather wand toy with stationary and moving states.
 * 
 * Props:
 * - state: 'stationary' | 'moving' (default 'stationary')
 * - onClick: click handler
 * - className: optional classes
 */
export default function Toy({
  state = 'stationary',
  onClick,
  className = '',
}) {
  const isMoving = state === 'moving';

  // Soft palette tokens
  const GINGER = '#E9AE72';
  const PINK = '#DDA5AF';
  const SKY = '#91AEC6';
  const COCOA = '#51453D';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label={`Feather toy, ${state}`}
      title={`Feather toy: ${state}`}
    >
      <svg
        viewBox="0 0 100 80"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="toy-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.22" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="50" cy="70" rx="36" ry="6" fill="url(#toy-shadow)" />

        {/* SVG Rule Respected: outer animated wrapper has NO transform attribute */}
        <g className={isMoving ? 'toy-moving-active' : ''}>
          {/* Wand stick */}
          <path
            d="M 16 68 L 54 36"
            stroke={GINGER}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 16 68 L 54 36"
            stroke={COCOA}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.2"
          />

          {/* Wooden handle grip */}
          <path
            d="M 16 68 L 26 60"
            stroke={COCOA}
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Flexible cord extending to feathers */}
          <path
            d="M 54 36 Q 66 28 72 38"
            fill="none"
            stroke={COCOA}
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Little metallic bell */}
          <circle cx="72" cy="38" r="3.2" fill="#F9D776" stroke={COCOA} strokeWidth="1.2" />

          {/* Soft pastel feather cluster */}
          <g className={isMoving ? 'toy-feathers-flutter' : ''}>
            {/* Top Pink Feather */}
            <path
              d="M 72 38 C 76 26, 86 24, 94 28 C 90 34, 82 38, 72 38 Z"
              fill={PINK}
              stroke={COCOA}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M 74 37 Q 84 30 92 29" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />

            {/* Middle Sky Blue Feather */}
            <path
              d="M 72 38 C 82 34, 92 40, 96 48 C 88 50, 78 46, 72 38 Z"
              fill={SKY}
              stroke={COCOA}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M 74 38 Q 84 43 94 47" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />

            {/* Bottom Ginger Feather */}
            <path
              d="M 72 38 C 74 48, 80 56, 88 58 C 84 50, 78 44, 72 38 Z"
              fill={GINGER}
              stroke={COCOA}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </button>
  );
}
