import React from 'react';
import { SleepingConeBack, SleepingConeFront } from './KittenCone.jsx';

export { UprightConeBack, UprightConeFront, SleepingConeBack, SleepingConeFront } from './KittenCone.jsx';

/**
 * UnwellKitten - Gentle, non-scary 'unwell' pose:
 * Lying down flat on belly (not curled), droopy half-closed eyes, ears lowered,
 * tail limp on the floor, very slow gentle breathing (.kitten-anim-unwell-body).
 */
export function UnwellKitten({ GINGER, CREAM, PINK, COCOA, TABBY, cone = false }) {
  return (
    <g className="kitten-unwell-root">
      <ellipse cx="104" cy="172" rx="80" ry="10" className="pointer-events-none" fill="url(#cat-shadow-gradient)" />

      <g className="kitten-anim-unwell-body">
        {/* Limp tail resting flat along the floor behind body */}
        <path
          d="M 158 159 C 170 161, 180 164, 190 163 C 195 162, 196 168, 189 169 C 177 171, 165 168, 154 165 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M 184 163 C 191 162, 196 164, 194 168 C 191 170, 186 170, 183 168 Z"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Flat prone elongated torso (not curled) */}
        <path
          d="M 64 152 C 66 124, 96 116, 130 118 C 158 120, 168 136, 166 158 C 164 167, 144 169, 112 169 C 82 169, 64 165, 64 152 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M 136 142 C 132 154, 138 165, 152 166" fill="none" stroke={COCOA} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 80 165 C 102 168, 126 168, 140 165" fill="none" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
        <path d="M 104 119 Q 106 132 103 142" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 122 119 Q 125 132 121 143" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 140 122 Q 143 134 139 144" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Outstretched front paws lying flat on the floor */}
        <ellipse cx="44" cy="166" rx="11" ry="5.5" fill={CREAM} stroke={COCOA} strokeWidth="2.8" />
        <ellipse cx="72" cy="168" rx="11" ry="5.5" fill={CREAM} stroke={COCOA} strokeWidth="2.8" />

        {cone && <SleepingConeBack COCOA={COCOA} />}

        {/* Low resting head with lowered ears and droopy half-closed eyes */}
        <g id="kitten-unwell-head">
          <path d="M 38 124 L 14 120 L 40 108 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.3" strokeLinejoin="round" />
          <path d="M 35 121 L 20 119 L 37 111 Z" fill={PINK} />
          <path d="M 86 124 L 110 120 L 84 108 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.3" strokeLinejoin="round" />
          <path d="M 89 121 L 104 119 L 87 111 Z" fill={PINK} />

          <ellipse cx="62" cy="136" rx="35" ry="28" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />
          <path d="M 62 111 L 62 121" stroke={TABBY} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 55 113 L 56 121" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 69 113 L 68 121" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" />

          <ellipse cx="62" cy="147" rx="17" ry="10.5" fill={CREAM} />
          <ellipse cx="38" cy="142" rx="6.5" ry="4.5" fill={PINK} opacity="0.45" />
          <ellipse cx="86" cy="142" rx="6.5" ry="4.5" fill={PINK} opacity="0.45" />

          {/* Droopy half-closed eyes */}
          <g>
            <path d="M 41 135 A 7.5 7 0 0 0 56 135 Z" fill={COCOA} />
            <circle cx="46" cy="137" r="1.6" fill="#FFFFFF" />
            <path d="M 39 134 Q 48.5 136 57 133" fill="none" stroke={COCOA} strokeWidth="3" strokeLinecap="round" />
            <path d="M 68 135 A 7.5 7 0 0 0 83 135 Z" fill={COCOA} />
            <circle cx="73" cy="137" r="1.6" fill="#FFFFFF" />
            <path d="M 85 134 Q 75.5 136 67 133" fill="none" stroke={COCOA} strokeWidth="3" strokeLinecap="round" />
          </g>

          <g stroke={COCOA} strokeWidth="1.7" strokeLinecap="round">
            <line x1="34" y1="143" x2="15" y2="146" />
            <line x1="35" y1="148" x2="17" y2="153" />
            <line x1="90" y1="143" x2="109" y2="146" />
            <line x1="89" y1="148" x2="107" y2="153" />
          </g>

          <polygon points="62,145 58.5,141 65.5,141" fill={PINK} stroke={COCOA} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M 56.5 151 Q 62 147.5 67.5 151" fill="none" stroke={COCOA} strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {cone && <SleepingConeFront COCOA={COCOA} CREAM={CREAM} />}
      </g>
    </g>
  );
}
