import React from 'react';

const CONE_FILL = '#CBE6F9';
const CONE_RIM = '#7FA9C7';

/**
 * PresentingKitten - Wholesome chibi side-profile feline lordosis ('presenting') pose
 * for Chapter 5's maturing / on-heat behavioral lesson: crouched chest & forearms on floor,
 * sloped back rising to elevated hindquarters, alternating hind-paw treading, angled tail.
 * Note: Zero transform="" attributes on animated <g> wrappers (pure CSS fill-box).
 */
export function PresentingKitten({
  GINGER = '#E9AE72',
  GINGER_DARK = '#D28B47',
  CREAM = '#F7F1E5',
  PINK = '#DDA5AF',
  COCOA = '#51453D',
  TABBY = '#C87F42',
  MOUTH_INTERIOR = '#9A3E4E',
  cone = false,
}) {
  return (
    <g className="kitten-presenting-root">
      <ellipse cx="106" cy="171" rx="76" ry="9" className="pointer-events-none" fill="url(#cat-shadow-gradient)" />

      {/* Far hind leg (treading 180° out of phase behind body) */}
      <g className="kitten-anim-present-hind-far">
        <path
          d="M 60 124 C 50 136, 50 152, 60 158 L 80 159 C 85 159, 85 152, 79 151 L 66 149 C 67 140, 72 132, 72 124 Z"
          fill={GINGER_DARK}
          stroke={COCOA}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <ellipse cx="76" cy="156" rx="9" ry="4.6" fill={CREAM} stroke={COCOA} strokeWidth="2.4" />
      </g>

      {/* Crouched-front, raised-rump lordosis body + tail + head */}
      <g className="kitten-anim-present-body">
        {/* Tail sloping down-left from the raised rump (matching reference silhouette) */}
        <g className="kitten-anim-present-tail">
          <path
            d="M 52 108 C 38 115, 24 134, 14 155 C 11 161, 18 165, 23 158 C 33 142, 44 125, 56 118 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M 35 128 L 41 133" stroke={TABBY} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 26 141 L 32 146" stroke={TABBY} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 19 148 C 14 155, 12 161, 17 163 C 21 164, 24 158, 26 153 Z" fill={CREAM} stroke={COCOA} strokeWidth="2.2" strokeLinejoin="round" />
        </g>

        {/* Far front forearm extended flat on floor */}
        <path d="M 142 153 L 182 150 C 188 150, 189 158, 182 159 L 142 160 Z" fill={CREAM} stroke={COCOA} strokeWidth="2.8" strokeLinejoin="round" />

        {/* Main lordosis torso: high rounded rump (left y=94), dipped swayback (mid y=126), low crouched chest (right y=156) */}
        <path
          d="M 46 116 C 46 95, 72 91, 88 103 C 102 114, 114 125, 130 126 C 142 126, 150 135, 146 152 C 143 162, 128 163, 110 160 C 94 157, 80 148, 66 141 C 52 135, 46 128, 46 116 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M 94 152 C 112 158, 130 160, 142 152 C 138 145, 130 142, 122 145 C 112 149, 102 150, 94 152 Z" fill={CREAM} />
        <path d="M 73 97 Q 75 111 72 121" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 93 108 Q 94 120 91 130" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 111 119 Q 112 130 109 139" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Near front elbow crouched flat on floor + outstretched cream forearm + paw */}
        <path
          d="M 124 146 C 120 155, 123 165, 134 165 L 177 161 C 185 160, 186 151, 176 151 L 140 154 C 137 149, 132 145, 124 146 Z"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M 120 135 C 118 145, 122 152, 132 152 C 138 152, 141 145, 137 137 Z" fill={GINGER} />
        <line x1="179" y1="153" x2="183" y2="153" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="179" y1="157" x2="183" y2="157" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />

        {cone && (
          <path
            d="M 138 142 L 156 100 C 178 96, 194 130, 180 155 L 144 150 Z"
            fill={CONE_FILL}
            fillOpacity="0.58"
            stroke={COCOA}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        )}

        {/* Low crouched chibi head resting close above outstretched front forearms */}
        <g className="kitten-anim-present-head">
          <path d="M 140 110 L 132 88 L 152 98 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.1" strokeLinejoin="round" />
          <path d="M 141 107 L 136 93 L 149 100 Z" fill={PINK} />
          <path d="M 156 108 L 160 84 L 174 104 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 158 105 L 161 90 L 170 103 Z" fill={PINK} />

          <ellipse cx="156" cy="128" rx="27" ry="23" fill={GINGER} stroke={COCOA} strokeWidth="3.4" />
          <path d="M 156 107 L 157 115" stroke={TABBY} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 150 109 L 151 115" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 162 109 L 162 115" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" />

          <ellipse cx="166" cy="136" rx="13.5" ry="9" fill={CREAM} />
          <ellipse cx="148" cy="133" rx="5.5" ry="3.8" fill={PINK} opacity="0.8" />
          <ellipse cx="176" cy="133" rx="4.5" ry="3.4" fill={PINK} opacity="0.78" />

          {/* Sweet glossy chibi eyes with soft affectionate upper lash curves */}
          <g>
            <ellipse cx="150" cy="126" rx="5.8" ry="6.8" fill={COCOA} />
            <circle cx="148.2" cy="123.5" r="2.2" fill="#FFFFFF" />
            <circle cx="152.2" cy="128.5" r="1" fill="#FFFFFF" />

            <ellipse cx="169" cy="126" rx="5.2" ry="6.2" fill={COCOA} />
            <circle cx="167.5" cy="123.5" r="2" fill="#FFFFFF" />
            <circle cx="171" cy="128.5" r="0.9" fill="#FFFFFF" />
          </g>

          {/* Pink nose & cute small trilling/calling cat mouth */}
          <polygon points="166.5,133 163,130 169.5,130" fill={PINK} stroke={COCOA} strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M 161 135.5 Q 163.8 139 166.5 136 Q 169.2 139 172 135.5" fill="none" stroke={COCOA} strokeWidth="2.1" strokeLinecap="round" />
          <ellipse cx="166.5" cy="139" rx="2.6" ry="2.8" fill={MOUTH_INTERIOR} stroke={COCOA} strokeWidth="1.5" />

          <g stroke={COCOA} strokeWidth="1.7" strokeLinecap="round">
            <line x1="175" y1="133" x2="190" y2="130" />
            <line x1="176" y1="137" x2="191" y2="138" />
            <line x1="143" y1="134" x2="129" y2="133" />
          </g>
        </g>

        {cone && <path d="M 156 100 C 176 98, 190 128, 180 155" fill="none" stroke={CONE_RIM} strokeWidth="3" strokeLinecap="round" />}
      </g>

      {/* Near hind leg (seamless hip join + bent hock + cream foot treading in place) */}
      <g className="kitten-anim-present-hind-near">
        {/* Seamless ginger thigh fill joining elevated hip without a top cross-seam */}
        <path
          d="M 52 118 C 42 132, 42 154, 53 161 L 76 164 C 82 164, 83 156, 75 155 L 61 152 C 63 143, 72 134, 75 122 Z"
          fill={GINGER}
        />
        <path
          d="M 52 120 C 42 133, 42 154, 53 161 L 76 164 C 82 164, 83 156, 75 155 L 61 152 C 63 144, 70 136, 73 127"
          fill="none"
          stroke={COCOA}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cream lower hind sock & paw (matching bent white hind foot in reference) */}
        <path
          d="M 49 154 C 49 161, 55 164, 75 164 C 82 164, 83 156, 75 155 L 59 153 Z"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <line x1="76" y1="158" x2="80" y2="158" stroke={COCOA} strokeWidth="1.7" strokeLinecap="round" />
        <line x1="76" y1="161" x2="80" y2="161" stroke={COCOA} strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </g>
  );
}
