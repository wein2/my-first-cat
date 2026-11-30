import React from 'react';

/**
 * LilyPot - Calm pastel inline SVG of a potted lily on the floor
 * with a clear bite mark on one leaf and chewed leaf pieces nearby.
 * Used in Chapter 6 'lily' scenario. Drawn inside Room children (z-40),
 * behind CatActor (zIndex 68).
 */
export default function LilyPot() {
  const COCOA = '#51453D';
  const POT = '#D99B78';
  const POT_DARK = '#C2825F';
  const LEAF = '#8FAF98';
  const LEAF_DARK = '#73957D';
  const PETAL = '#F7F1E5';
  const PETAL_PINK = '#DDA5AF';

  return (
    <div
      data-testid="lily-pot"
      className="absolute pointer-events-none select-none"
      style={{
        left: '29%',
        top: '70%',
        width: '23%',
        transform: 'translate(-50%, -50%)',
      }}
      aria-label="Lily plant with chewed leaf"
    >
      <svg
        viewBox="0 0 120 130"
        className="w-full h-auto overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        {/* Floor shadow */}
        <ellipse cx="56" cy="116" rx="44" ry="8" fill={COCOA} opacity="0.2" />

        {/* Stems */}
        <path
          d="M 54 78 Q 48 50 40 30"
          fill="none"
          stroke={LEAF_DARK}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 56 78 Q 62 48 70 28"
          fill="none"
          stroke={LEAF_DARK}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Intact Left Leaf */}
        <path
          d="M 52 76 C 28 72, 16 56, 22 46 C 32 48, 46 58, 54 74 Z"
          fill={LEAF}
          stroke={COCOA}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Right Leaf with clear crescent bite marks taken out */}
        <path
          d="M 58 76 C 66 60, 80 50, 96 50 C 90 56, 90 62, 97 65 C 90 69, 91 74, 96 77 C 82 82, 68 80, 58 76 Z"
          fill={LEAF}
          stroke={COCOA}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Lily Blossoms */}
        <g transform="translate(38, 26)">
          <ellipse cx="-8" cy="-2" rx="10" ry="5" transform="rotate(-25 -8 -2)" fill={PETAL} stroke={COCOA} strokeWidth="2.2" />
          <ellipse cx="8" cy="-2" rx="10" ry="5" transform="rotate(25 8 -2)" fill={PETAL} stroke={COCOA} strokeWidth="2.2" />
          <ellipse cx="0" cy="-9" rx="6" ry="11" fill={PETAL} stroke={COCOA} strokeWidth="2.2" />
          <circle cx="0" cy="-3" r="3" fill={PETAL_PINK} />
        </g>

        <g transform="translate(72, 24)">
          <ellipse cx="-8" cy="-2" rx="9" ry="4.5" transform="rotate(-20 -8 -2)" fill={PETAL} stroke={COCOA} strokeWidth="2.2" />
          <ellipse cx="8" cy="-2" rx="9" ry="4.5" transform="rotate(20 8 -2)" fill={PETAL} stroke={COCOA} strokeWidth="2.2" />
          <ellipse cx="0" cy="-8" rx="5.5" ry="10" fill={PETAL} stroke={COCOA} strokeWidth="2.2" />
          <circle cx="0" cy="-2" r="2.8" fill={PETAL_PINK} />
        </g>

        {/* Terracotta Pot */}
        <path
          d="M 34 82 L 78 82 L 72 114 C 71 117, 41 117, 40 114 Z"
          fill={POT}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect
          x="30"
          y="74"
          width="52"
          height="10"
          rx="4"
          fill={POT_DARK}
          stroke={COCOA}
          strokeWidth="3"
        />

        {/* Chewed leaf fragments on the floor beside the pot */}
        <path
          d="M 90 110 C 96 105, 106 107, 108 113 C 101 116, 93 115, 90 110 Z"
          fill={LEAF}
          stroke={COCOA}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="84" cy="115" r="3" fill={LEAF} stroke={COCOA} strokeWidth="1.8" />
      </svg>
    </div>
  );
}
