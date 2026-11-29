import React from 'react';

/**
 * LitterTray - Soft pastel cat litter box with clean, partial, and dirty states.
 * 
 * Props:
 * - state: 'clean' | 'partial' | 'dirty' (default 'clean')
 * - onClick: click handler
 * - className: optional classes
 */
export default function LitterTray({
  state = 'clean',
  onClick,
  className = '',
}) {
  const isDirty = state === 'dirty';
  const isPartial = state === 'partial';

  // Soft palette tokens
  const PINK_PASTEL = '#DDA5AF';
  const PINK_DARK = '#C58994';
  const SAND = '#EFE5D5';
  const SAND_SHADOW = '#DFCDB8';
  const CLUMP = '#75543D';
  const CLUMP_DARK = '#513723';
  const COCOA = '#51453D';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center cursor-pointer select-none rounded-2xl p-1 transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none min-w-[56px] min-h-[56px] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:min-w-[56px] before:min-h-[56px] before:w-full before:h-full ${className}`}
      aria-label={`Litter tray, ${state}`}
      title={`Litter tray: ${state}`}
    >
      <svg
        viewBox="0 0 120 75"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <defs>
          <radialGradient id="tray-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="60" cy="62" rx="54" ry="10" fill="url(#tray-shadow)" />

        {/* Tray outer plastic tub */}
        <path
          d="M 10 32 L 18 58 C 20 62, 28 64, 60 64 C 92 64, 100 62, 102 58 L 110 32 Z"
          fill={PINK_PASTEL}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Tray rolled rim */}
        <ellipse
          cx="60"
          cy="32"
          rx="50"
          ry="15"
          fill={PINK_DARK}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Inner tray sand bed */}
        <ellipse
          cx="60"
          cy="34"
          rx="44"
          ry="12"
          fill={SAND}
          stroke={SAND_SHADOW}
          strokeWidth="1.5"
        />

        {/* Rake pattern on clean sand */}
        <path
          d="M 28 34 Q 60 38 92 34"
          fill="none"
          stroke={SAND_SHADOW}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 34 38 Q 60 42 86 38"
          fill="none"
          stroke={SAND_SHADOW}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Clumps when dirty or partial */}
        {(isDirty || isPartial) && (
          <g>
            {/* Clump 1 (present in partial & dirty) */}
            <g>
              <ellipse cx="44" cy="35" rx="6" ry="4" fill={CLUMP_DARK} />
              <circle cx="43" cy="33" r="3.2" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
              <circle cx="47" cy="35" r="2.8" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
            </g>

            {/* Clumps 2, 3, 4 (dirty with 3-4 distinct brown clumps per prompt specification) */}
            {isDirty && (
              <>
                {/* Clump 2 */}
                <g>
                  <ellipse cx="64" cy="37" rx="7" ry="4.5" fill={CLUMP_DARK} />
                  <circle cx="62" cy="35" r="3.5" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
                  <circle cx="67" cy="36" r="3.0" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
                </g>

                {/* Clump 3 */}
                <g>
                  <ellipse cx="78" cy="32" rx="5.5" ry="3.5" fill={CLUMP_DARK} />
                  <circle cx="77" cy="31" r="2.8" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
                  <circle cx="81" cy="33" r="2.4" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
                </g>

                {/* Clump 4 */}
                <g>
                  <ellipse cx="32" cy="32" rx="5" ry="3.2" fill={CLUMP_DARK} />
                  <circle cx="31" cy="31" r="2.6" fill={CLUMP} stroke={COCOA} strokeWidth="1" />
                </g>
              </>
            )}
          </g>
        )}

        {/* Front rim highlight */}
        <path
          d="M 22 42 C 24 54, 40 59, 60 59 C 80 59, 96 54, 98 42"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Small scoop handle hanging on the side */}
        <path
          d="M 103 33 L 112 28 C 114 27, 116 29, 115 31 L 107 40"
          fill="none"
          stroke={COCOA}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="114" cy="29" r="2.5" fill={SAND} stroke={COCOA} strokeWidth="1.2" />
      </svg>
    </button>
  );
}
