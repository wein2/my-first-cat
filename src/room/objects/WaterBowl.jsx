import React from 'react';

/**
 * WaterBowl - Soft glazed ceramic water bowl with animated ripples.
 * 
 * Props:
 * - state: 'empty' | 'full' (default 'empty')
 * - rippling: boolean (default false), activates concentric water ripples
 * - onClick: click handler
 * - className: optional classes
 */
export default function WaterBowl({
  state = 'empty',
  rippling = false,
  onClick,
  className = '',
}) {
  const isFull = state === 'full';

  // Soft palette tokens
  const SKY = '#91AEC6';
  const SKY_DARK = '#7293AE';
  const SKY_LIGHT = '#BCE0FD';
  const CREAM = '#F7F1E5';
  const COCOA = '#51453D';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label={`Water bowl, ${state}${rippling ? ', rippling' : ''}`}
      title={`Water bowl: ${state}`}
    >
      <svg
        viewBox="0 0 100 70"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="water-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="50" cy="58" rx="42" ry="9" fill="url(#water-shadow)" />

        {/* Bowl outer ceramic body */}
        <path
          d="M 12 28 C 12 48, 24 58, 50 58 C 76 58, 88 48, 88 28 Z"
          fill={SKY}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Cute waterdrop motif on bowl body */}
        <path
          d="M 50 44 C 47 47, 45 49, 45 51 C 45 54, 47 55, 50 55 C 53 55, 55 54, 55 51 C 55 49, 53 47, 50 44 Z"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="1.5"
        />

        {/* Bowl rim outer ellipse */}
        <ellipse
          cx="50"
          cy="28"
          rx="38"
          ry="14"
          fill={SKY_DARK}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Bowl interior hollow */}
        <ellipse
          cx="50"
          cy="28"
          rx="33"
          ry="11"
          fill={isFull ? SKY : CREAM}
        />

        {/* Water surface details when full */}
        {isFull ? (
          <g>
            {/* Deep water body */}
            <ellipse
              cx="50"
              cy="28"
              rx="31"
              ry="10"
              fill={SKY}
            />

            {/* Water glistening highlight arcs */}
            <path
              d="M 28 27 C 32 23, 40 22, 46 22"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M 60 25 C 64 25, 68 27, 72 29"
              fill="none"
              stroke={SKY_LIGHT}
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Ripple rings when rippling is true */}
            {rippling && (
              <g className="water-ripples-group">
                {/* Note: SVG rule respected - no transform attribute on animated elements */}
                <ellipse
                  cx="50"
                  cy="28"
                  rx="14"
                  ry="5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="water-ripple-1"
                />
                <ellipse
                  cx="50"
                  cy="28"
                  rx="24"
                  ry="8"
                  fill="none"
                  stroke={SKY_LIGHT}
                  strokeWidth="1.8"
                  className="water-ripple-2"
                />
              </g>
            )}
          </g>
        ) : (
          /* Empty bowl depth shadow */
          <path
            d="M 22 28 C 22 34, 34 37, 50 37 C 66 37, 78 34, 78 28 C 78 24, 66 21, 50 21 C 34 21, 22 24, 22 28 Z"
            fill={COCOA}
            opacity="0.08"
          />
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
