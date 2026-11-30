import React from 'react';
import { SleepingConeBack, SleepingConeFront } from './KittenCone.jsx';

/**
 * RollingKitten - Playful rolled-over pose ('rolling'):
 * Kitten lying on its back/side, cream belly facing up, all four paws loosely up
 * in the air, curved tail on the floor, and happy half-closed eyes.
 * Note: Never puts transform="" on animated <g> elements (uses pure CSS fill-box anchors).
 */
export function RollingKitten({
  GINGER = '#E9AE72',
  GINGER_DARK = '#D28B47',
  CREAM = '#F7F1E5',
  PINK = '#DDA5AF',
  COCOA = '#51453D',
  TABBY = '#C87F42',
  cone = false,
}) {
  return (
    <g className="kitten-rolling-root">
      {/* 1. Ground shadow (remains grounded while body rocks) */}
      <ellipse
        cx="104"
        cy="168"
        rx="68"
        ry="11"
        className="pointer-events-none"
        fill="url(#cat-shadow-gradient)"
      />

      {/* 2. Rocking belly-up body wrapper (no transform attribute on <g>) */}
      <g className="kitten-anim-rolling-body">
        {/* Curved tail resting playfully along the floor */}
        <g className="kitten-anim-rolling-tail">
          <path
            d="M 150 154 C 166 158, 186 152, 188 136 C 189 126, 179 122, 173 128 C 169 133, 173 140, 166 145 C 160 149, 152 149, 146 148 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M 186 132 C 183 124, 174 125, 173 131 C 176 135, 182 137, 186 132 Z"
            fill={CREAM}
            stroke={COCOA}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>

        {/* Far-side front & hind paws loosely up in the air (wiggle group B) */}
        <g className="kitten-anim-rolling-paws-b">
          {/* Far front paw up */}
          <path
            d="M 84 122 C 82 106, 86 92, 95 90 C 103 89, 105 102, 98 118 Z"
            fill={GINGER_DARK}
            stroke={COCOA}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <ellipse cx="95" cy="93" rx="7.5" ry="6" fill={CREAM} stroke={COCOA} strokeWidth="2.4" />
          <circle cx="95" cy="93" r="2.2" fill={PINK} />

          {/* Far hind paw up */}
          <path
            d="M 134 126 C 134 110, 140 96, 149 95 C 157 95, 158 108, 148 124 Z"
            fill={GINGER_DARK}
            stroke={COCOA}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <ellipse cx="149" cy="98" rx="8" ry="6" fill={CREAM} stroke={COCOA} strokeWidth="2.4" />
          <circle cx="149" cy="98" r="2.2" fill={PINK} />
        </g>

        {/* Rolled-over back/torso resting on floor with plump cream belly facing UP */}
        <path
          d="M 64 142 C 64 114, 92 108, 126 112 C 154 115, 164 132, 160 152 C 156 165, 134 167, 108 166 C 80 165, 64 157, 64 142 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Tabby stripes peeking along the lower rounded back against the floor */}
        <path d="M 98 165 Q 100 154 98 148" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 116 166 Q 118 154 115 148" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 134 164 Q 136 153 132 147" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Soft exposed cream belly facing UP */}
        <path
          d="M 80 132 C 86 113, 134 114, 144 133 C 146 145, 128 150, 110 149 C 90 148, 78 142, 80 132 Z"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {cone && <SleepingConeBack COCOA={COCOA} />}

        {/* Playful rolled head */}
        <g id="kitten-rolling-head">
          {/* Playful perky ears */}
          <path d="M 34 116 L 14 96 L 44 98 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.3" strokeLinejoin="round" />
          <path d="M 33 112 L 20 99 L 41 100 Z" fill={PINK} />
          <path d="M 64 98 L 74 76 L 88 99 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.3" strokeLinejoin="round" />
          <path d="M 67 96 L 74 82 L 83 97 Z" fill={PINK} />

          {/* Round head */}
          <ellipse cx="56" cy="124" rx="34" ry="29" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />
          <path d="M 55 98 L 56 108" stroke={TABBY} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 48 100 L 50 108" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 62 100 L 61 108" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" />

          {/* Cream muzzle & rosy cheeks */}
          <ellipse cx="57" cy="133" rx="17" ry="11" fill={CREAM} />
          <ellipse cx="35" cy="129" rx="6.5" ry="4.5" fill={PINK} opacity="0.78" />
          <ellipse cx="79" cy="129" rx="6.5" ry="4.5" fill={PINK} opacity="0.78" />

          {/* Happy half-closed playful eyes (curved happy upper lids + warm half-moon pupils) */}
          <g>
            <path d="M 39 121 A 6 5.2 0 0 0 51 121 Z" fill={COCOA} />
            <circle cx="43.5" cy="122.5" r="1.6" fill="#FFFFFF" />
            <path d="M 37 121 Q 45 114 53 121" fill="none" stroke={COCOA} strokeWidth="3.2" strokeLinecap="round" />

            <path d="M 63 121 A 6 5.2 0 0 0 75 121 Z" fill={COCOA} />
            <circle cx="67.5" cy="122.5" r="1.6" fill="#FFFFFF" />
            <path d="M 61 121 Q 69 114 77 121" fill="none" stroke={COCOA} strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* Whiskers */}
          <g stroke={COCOA} strokeWidth="1.7" strokeLinecap="round">
            <line x1="30" y1="128" x2="12" y2="124" />
            <line x1="29" y1="133" x2="11" y2="134" />
            <line x1="83" y1="128" x2="100" y2="124" />
            <line x1="84" y1="133" x2="101" y2="134" />
          </g>

          {/* Pink nose & happy playful 'w' smile */}
          <polygon points="57,131 53.5,127 60.5,127" fill={PINK} stroke={COCOA} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M 50.5 133.5 Q 53.8 138 57 134.5 Q 60.2 138 63.5 133.5" fill="none" stroke={COCOA} strokeWidth="2.3" strokeLinecap="round" />
        </g>

        {cone && <SleepingConeFront COCOA={COCOA} CREAM={CREAM} />}

        {/* Near-side front & hind paws loosely up in the air (wiggle group A) */}
        <g className="kitten-anim-rolling-paws-a">
          {/* Near front paw curled loosely up */}
          <path
            d="M 76 142 C 70 126, 70 108, 79 104 C 87 102, 91 114, 86 134 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <ellipse cx="79" cy="107" rx="8.5" ry="6.5" fill={CREAM} stroke={COCOA} strokeWidth="2.6" />
          <circle cx="79" cy="107" r="2.4" fill={PINK} />

          {/* Near hind paw kicked loosely up */}
          <path
            d="M 124 146 C 122 128, 126 110, 136 106 C 145 104, 148 118, 139 138 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <ellipse cx="136" cy="109" rx="9" ry="6.5" fill={CREAM} stroke={COCOA} strokeWidth="2.6" />
          <circle cx="136" cy="109" r="2.5" fill={PINK} />
        </g>
      </g>
    </g>
  );
}
