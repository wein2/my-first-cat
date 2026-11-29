import React from 'react';

/**
 * FoodBowl - Cute ceramic food bowl with kibble states.
 * 
 * Props:
 * - state: 'empty' | 'full' | 'half' (default 'empty')
 * - onClick: click handler
 * - className: optional classes
 */
export default function FoodBowl({
  state = 'empty',
  onClick,
  className = '',
}) {
  const isFull = state === 'full';
  const isHalf = state === 'half';
  const hasFood = isFull || isHalf;

  // Soft palette tokens
  const SAGE = '#8FAF98';
  const SAGE_DARK = '#7A9A83';
  const CREAM = '#F7F1E5';
  const COCOA = '#51453D';
  const KIBBLE = '#C87F42';
  const KIBBLE_DARK = '#9E5B28';
  const KIBBLE_LIGHT = '#E9AE72';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label={`Food bowl, ${state}`}
      title={`Food bowl: ${state}`}
    >
      <svg
        viewBox="0 0 100 70"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="food-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="50" cy="58" rx="42" ry="9" fill="url(#food-shadow)" />

        {/* Bowl outer ceramic body */}
        <path
          d="M 12 28 C 12 48, 24 58, 50 58 C 76 58, 88 48, 88 28 Z"
          fill={SAGE}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Decorative cream stripe */}
        <path
          d="M 18 36 C 26 48, 40 52, 50 52 C 60 52, 74 48, 82 36"
          fill="none"
          stroke={CREAM}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Bowl rim outer ellipse */}
        <ellipse
          cx="50"
          cy="28"
          rx="38"
          ry="14"
          fill={SAGE_DARK}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Bowl interior hollow */}
        <ellipse
          cx="50"
          cy="28"
          rx="33"
          ry="11"
          fill={CREAM}
        />

        {/* Inner rim depth shading */}
        <path
          d="M 17 28 C 17 37, 32 40, 50 40 C 68 40, 83 37, 83 28 C 83 22, 68 19, 50 19 C 32 19, 17 22, 17 28 Z"
          fill={COCOA}
          opacity="0.1"
        />

        {/* Kibbles when half or full */}
        {hasFood && (
          <g>
            {/* Base mound */}
            <ellipse
              cx="50"
              cy="27"
              rx={isFull ? 28 : 20}
              ry={isFull ? 10 : 7}
              fill={KIBBLE_DARK}
            />

            {/* Individual crunchy kibbles */}
            <circle cx="42" cy="25" r="3.5" fill={KIBBLE} stroke={COCOA} strokeWidth="1.2" />
            <circle cx="58" cy="26" r="3.2" fill={KIBBLE} stroke={COCOA} strokeWidth="1.2" />
            <circle cx="50" cy="23" r="3.8" fill={KIBBLE_LIGHT} stroke={COCOA} strokeWidth="1.2" />
            <circle cx="35" cy="27" r="3.0" fill={KIBBLE} stroke={COCOA} strokeWidth="1.2" />
            <circle cx="64" cy="28" r="3.2" fill={KIBBLE} stroke={COCOA} strokeWidth="1.2" />

            {/* Top heap when full */}
            {isFull && (
              <>
                <circle cx="48" cy="18" r="3.5" fill={KIBBLE_LIGHT} stroke={COCOA} strokeWidth="1.2" />
                <circle cx="54" cy="19" r="3.4" fill={KIBBLE} stroke={COCOA} strokeWidth="1.2" />
                <circle cx="44" cy="21" r="3.2" fill={KIBBLE} stroke={COCOA} strokeWidth="1.2" />
                <circle cx="56" cy="22" r="3.2" fill={KIBBLE_LIGHT} stroke={COCOA} strokeWidth="1.2" />
                {/* Cute star kibble topper */}
                <polygon
                  points="50,13 51.5,17 55.5,17 52.5,19.5 53.5,23.5 50,21 46.5,23.5 47.5,19.5 44.5,17 48.5,17"
                  fill="#F9D776"
                  stroke={COCOA}
                  strokeWidth="1.2"
                />
              </>
            )}
          </g>
        )}

        {/* Soft highlight arc on the bowl front */}
        <path
          d="M 22 42 C 26 49, 36 53, 44 54"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </button>
  );
}
