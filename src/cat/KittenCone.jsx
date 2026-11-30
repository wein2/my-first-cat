import React from 'react';

const CONE_FILL = '#CBE6F9';
const CONE_FRONT = '#DCF0FC';
const CONE_RIM = '#7FA9C7';

export function UprightConeBack({ headCY = 76, COCOA = '#51453D', CREAM = '#F7F1E5' }) {
  const dy = headCY - 76;
  return (
    <g data-testid="kitten-cone-back" transform={`translate(0, ${dy})`} className="pointer-events-none">
      <path
        d="M 74 113 L 30 66 C 24 20, 176 20, 170 66 L 126 113 Z"
        fill={CONE_FILL}
        fillOpacity="0.62"
        stroke={COCOA}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M 31 65 C 26 23, 174 23, 169 65"
        fill="none"
        stroke={CONE_RIM}
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <line x1="60" y1="36" x2="78" y2="106" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <line x1="140" y1="36" x2="122" y2="106" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <ellipse cx="100" cy="113" rx="26" ry="7" fill={CREAM} stroke={COCOA} strokeWidth="2" />
    </g>
  );
}

export function UprightConeFront({ headCY = 76, COCOA = '#51453D', CREAM = '#F7F1E5' }) {
  const dy = headCY - 76;
  return (
    <g data-testid="kitten-cone-front" transform={`translate(0, ${dy})`} className="pointer-events-none">
      <path
        d="M 30 66 C 34 108, 66 126, 100 126 C 134 126, 166 108, 170 66 L 126 113 C 114 119, 86 119, 74 113 Z"
        fill={CONE_FRONT}
        fillOpacity="0.5"
        stroke={COCOA}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M 74 113 C 86 120, 114 120, 126 113" fill="none" stroke={CREAM} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M 74 113 C 86 120, 114 120, 126 113" fill="none" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
      <circle cx="142" cy="96" r="2.5" fill={CREAM} stroke={COCOA} strokeWidth="1.5" />
    </g>
  );
}

export function SleepingConeBack({ COCOA = '#51453D' }) {
  return (
    <g data-testid="kitten-cone-back" className="pointer-events-none">
      <ellipse
        cx="75"
        cy="125"
        rx="48"
        ry="39"
        transform="rotate(-8 75 125)"
        fill={CONE_FILL}
        fillOpacity="0.62"
        stroke={COCOA}
        strokeWidth="2.6"
      />
      <path
        d="M 30 116 C 36 86, 104 80, 120 112"
        fill="none"
        stroke={CONE_RIM}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.85"
      />
    </g>
  );
}

export function SleepingConeFront({ COCOA = '#51453D', CREAM = '#F7F1E5' }) {
  return (
    <g data-testid="kitten-cone-front" className="pointer-events-none">
      <path
        d="M 29 128 C 34 156, 56 165, 80 165 C 102 165, 118 152, 122 132 C 110 150, 94 157, 77 157 C 58 157, 40 146, 29 128 Z"
        fill={CONE_FRONT}
        fillOpacity="0.5"
        stroke={COCOA}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="108" cy="148" r="2.2" fill={CREAM} stroke={COCOA} strokeWidth="1.4" />
    </g>
  );
}
