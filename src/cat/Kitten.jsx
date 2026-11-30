import React from 'react';
import {
  UprightConeBack,
  UprightConeFront,
  SleepingConeBack,
  SleepingConeFront,
  UnwellKitten,
} from './KittenExtras.jsx';
import { RollingKitten } from './RollingKitten.jsx';
import { PresentingKitten } from './PresentingKitten.jsx';

/**
 * Kitten - Chibi layered SVG kitten component.
 * 
 * Props:
 * - behavior: 'idle' | 'walking' | 'nudging' | 'happy' | 'meowing' | 'eating' |
 *             'drinking' | 'sleeping' | 'playing' | 'scratching' | 'usingLitter' |
 *             'hesitating' | 'hiding' | 'annoyed' | 'yawning' | 'unwell' | 'rolling' |
 *             'presenting' (default: 'idle')
 * - size: number in px (default: 160)
 * - mood: optional override for expression ('happy' | 'annoyed' | 'sleepy' | 'curious' etc.)
 * - cone: optional boolean (default: false) — protective E-collar cone
 * - className: optional additional class names
 */
export default function Kitten({
  behavior = 'idle',
  size = 160,
  mood,
  cone = false,
  className = '',
  onClick,
  onKittenClick,
}) {
  const effectiveMood = mood || behavior;
  const isSleeping = behavior === 'sleeping';
  const isHiding = behavior === 'hiding';
  const isScratching = behavior === 'scratching';
  const isUnwell = behavior === 'unwell';
  const isRolling = behavior === 'rolling';
  const isPresenting = behavior === 'presenting';

  // SVG palette tokens from project theme
  const GINGER = '#E9AE72';
  const GINGER_DARK = '#D28B47';
  const CREAM = '#F7F1E5';
  const PINK = '#DDA5AF';
  const COCOA = '#51453D';
  const TABBY = '#C87F42';
  const MOUTH_INTERIOR = '#9A3E4E';

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`kitten kitten--${behavior} select-none overflow-visible ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`Kitten feeling ${behavior}`}
      role="img"
      onClick={onClick || onKittenClick}
    >
      <defs>
        {/* Soft ground shadow gradient */}
        <radialGradient id="cat-shadow-gradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COCOA} stopOpacity="0.25" />
          <stop offset="65%" stopColor={COCOA} stopOpacity="0.10" />
          <stop offset="100%" stopColor={COCOA} stopOpacity="0" />
        </radialGradient>
      </defs>

      {isSleeping ? (
        <CurledSleepingKitten
          GINGER={GINGER}
          GINGER_DARK={GINGER_DARK}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
          cone={cone}
        />
      ) : isUnwell ? (
        <UnwellKitten
          GINGER={GINGER}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
          cone={cone}
        />
      ) : isRolling ? (
        <RollingKitten
          GINGER={GINGER}
          GINGER_DARK={GINGER_DARK}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
          cone={cone}
        />
      ) : isPresenting ? (
        <PresentingKitten
          GINGER={GINGER}
          GINGER_DARK={GINGER_DARK}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
          MOUTH_INTERIOR={MOUTH_INTERIOR}
          cone={cone}
        />
      ) : isHiding ? (
        <CurledHidingKitten
          GINGER={GINGER}
          GINGER_DARK={GINGER_DARK}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
        />
      ) : isScratching ? (
        <ScratchingKitten
          GINGER={GINGER}
          GINGER_DARK={GINGER_DARK}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
        />
      ) : (
        <StandardKitten
          behavior={behavior}
          effectiveMood={effectiveMood}
          cone={cone}
          GINGER={GINGER}
          GINGER_DARK={GINGER_DARK}
          CREAM={CREAM}
          PINK={PINK}
          COCOA={COCOA}
          TABBY={TABBY}
          MOUTH_INTERIOR={MOUTH_INTERIOR}
        />
      )}
    </svg>
  );
}

/**
 * Standard pose kitten (upright, active, eating, scratching, using litter, etc.)
 */
function StandardKitten({
  behavior,
  effectiveMood,
  cone = false,
  GINGER,
  GINGER_DARK,
  CREAM,
  PINK,
  COCOA,
  TABBY,
  MOUTH_INTERIOR,
}) {
  const isAnnoyed = behavior === 'annoyed' || effectiveMood === 'annoyed';
  const isHiding = behavior === 'hiding';
  const isHesitating = behavior === 'hesitating';
  const isPlaying = behavior === 'playing';
  const isEating = behavior === 'eating';
  const isDrinking = behavior === 'drinking';
  const isEatingOrDrinking = isEating || isDrinking;
  const isUsingLitter = behavior === 'usingLitter';
  const isMeowing = behavior === 'meowing';
  const isHappy = behavior === 'happy' || effectiveMood === 'happy';
  const isYawning = behavior === 'yawning' || effectiveMood === 'yawning';

  // Eating/Drinking: cat is bending down with head lowered near floor
  const headCY = isEatingOrDrinking ? 134 : 76;
  const headRX = isEatingOrDrinking ? 44 : 48;
  const headRY = isEatingOrDrinking ? 38 : 43;

  return (
    <g className="kitten-standard-root">
      {/* 1. DROP SHADOW */}
      <g id="kitten-group-shadow" className="pointer-events-none">
        <ellipse
          cx="100"
          cy={isEatingOrDrinking ? '184' : '185'}
          rx={isEatingOrDrinking ? '52' : isPlaying ? '42' : '48'}
          ry={isEatingOrDrinking ? '8' : '7'}
          fill="url(#cat-shadow-gradient)"
        />
      </g>

      {/* 2. TAIL */}
      <g id="kitten-group-tail">
        <g className="kitten-anim-tail">
          {isEatingOrDrinking ? (
            /* Eating/Drinking: Content tail resting gently behind */
            <>
              <path
                d="M 132 152 C 152 152, 172 142, 174 122 C 175 110, 164 104, 154 108 C 146 112, 146 120, 152 124 C 158 128, 160 136, 146 146 C 138 150, 128 152, 124 152"
                fill={GINGER}
                stroke={COCOA}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 168 112 C 162 106, 152 110, 152 116 C 158 120, 162 123, 166 120 C 169 117, 169 114, 168 112 Z"
                fill={CREAM}
                stroke={COCOA}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </>
          ) : (
            /* Default upright fluffy tail */
            <>
              <path
                d="M 128 148 C 146 148, 168 136, 172 110 C 174 96, 162 86, 150 90 C 142 93, 140 102, 146 106 C 154 110, 158 120, 144 134 C 136 142, 126 144, 122 147"
                fill={GINGER}
                stroke={COCOA}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 166 94 C 160 88, 148 91, 148 98 C 154 103, 158 107, 162 104 C 166 100, 166 96, 166 94 Z"
                fill={CREAM}
                stroke={COCOA}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M 152 116 Q 160 119 164 125" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
            </>
          )}
        </g>
      </g>

      {/* 3. BODY & HIPS */}
      <g id="kitten-group-body">
        <g className="kitten-anim-body">
          {isEatingOrDrinking ? (
            /* Eating / Drinking posture: crouched low, bending down toward floor */
            <>
              {/* Back rounded hips in crouch */}
              <ellipse cx="64" cy="160" rx="18" ry="16" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />
              <ellipse cx="136" cy="160" rx="18" ry="16" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />

              {/* Low crouched body sloping downward forward */}
              <path
                d="M 66 146 C 64 126, 82 120, 100 120 C 118 120, 136 126, 134 146 C 132 172, 68 172, 66 146 Z"
                fill={GINGER}
                stroke={COCOA}
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Tabby stripes on crouched back */}
              <path d="M 90 123 Q 92 133 90 140" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M 100 122 L 100 139" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M 110 123 Q 108 133 110 140" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />

              {/* Cream chest patch */}
              <ellipse cx="100" cy="154" rx="20" ry="14" fill={CREAM} />
            </>
          ) : (
            /* Normal upright seated torso */
            <>
              <ellipse cx="72" cy="158" rx="16" ry="18" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />
              <ellipse cx="128" cy="158" rx="16" ry="18" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />
              <path
                d="M 78 114 C 74 135, 68 162, 78 174 C 84 180, 116 180, 122 174 C 132 162, 126 135, 122 114 Z"
                fill={GINGER}
                stroke={COCOA}
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <ellipse cx="100" cy="148" rx="20" ry="22" fill={CREAM} />
            </>
          )}
        </g>
      </g>

      {/* 4. HEAD & FACIAL FEATURES */}
      <g id="kitten-group-head">
        <g className="kitten-anim-head">
          {cone && <UprightConeBack headCY={headCY} COCOA={COCOA} CREAM={CREAM} />}

          {/* EARS */}
          <g id="kitten-subgroup-ears">
            {isEatingOrDrinking ? (
              /* Eating/Drinking: relaxed content ears resting sideways on lowered head */
              <>
                <path d="M 64 122 L 40 100 L 78 108 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 62 118 L 46 104 L 72 110 Z" fill={PINK} />
                <path d="M 136 122 L 160 100 L 122 108 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 138 118 L 154 104 L 128 110 Z" fill={PINK} />
              </>
            ) : isAnnoyed ? (
              /* Annoyed: airplane ears flattened sideways */
              <>
                <path d="M 64 64 L 26 58 L 56 46 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 58 60 L 32 56 L 52 48 Z" fill={PINK} />
                <path d="M 136 64 L 174 58 L 144 46 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 142 60 L 168 56 L 148 48 Z" fill={PINK} />
              </>
            ) : isUsingLitter ? (
              /* Using litter: alert focused ears turned slightly outward */
              <>
                <path d="M 64 58 L 42 26 L 84 42 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 63 52 L 49 32 L 78 43 Z" fill={PINK} />
                <path d="M 136 58 L 158 26 L 116 42 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 137 52 L 151 32 L 122 43 Z" fill={PINK} />
              </>
            ) : isHiding || isHesitating ? (
              /* Hiding / Hesitating: ears lower and tilted back */
              <>
                <path d="M 62 58 L 38 36 L 76 46 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 60 54 L 43 38 L 72 46 Z" fill={PINK} />
                <path d="M 138 58 L 162 36 L 124 46 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 140 54 L 157 38 L 128 46 Z" fill={PINK} />
              </>
            ) : isYawning ? (
              /* Yawning: ears relaxed and tilted slightly back */
              <>
                <path d="M 62 58 L 40 30 L 78 44 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 60 52 L 46 33 L 74 44 Z" fill={PINK} />
                <path d="M 138 58 L 160 30 L 122 44 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 140 52 L 154 33 L 126 44 Z" fill={PINK} />
              </>
            ) : (
              /* Upright perky ears (default, happy, meowing, walking, scratching, playing) */
              <>
                <path d="M 64 56 L 46 20 L 86 38 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 63 50 L 52 26 L 80 39 Z" fill={PINK} />
                <path d="M 136 56 L 154 20 L 114 38 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M 137 50 L 148 26 L 120 39 Z" fill={PINK} />
              </>
            )}
          </g>

          {/* HEAD BASE: Chibi round head */}
          <ellipse
            cx="100"
            cy={headCY}
            rx={headRX}
            ry={headRY}
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.5"
          />

          {/* TABBY FOREHEAD STRIPES */}
          <g id="kitten-subgroup-stripes">
            <path
              d={isEatingOrDrinking ? "M 100 102 L 100 114" : "M 100 37 L 100 50"}
              stroke={TABBY}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={isEatingOrDrinking ? "M 92 104 Q 95 110 94 114" : "M 91 39 Q 94 45 93 49"}
              stroke={TABBY}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={isEatingOrDrinking ? "M 108 104 Q 105 110 106 114" : "M 109 39 Q 106 45 107 49"}
              stroke={TABBY}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* CREAM MUZZLE */}
          <ellipse
            cx="100"
            cy={headCY + 13}
            rx={isEatingOrDrinking ? 19 : 21}
            ry={isEatingOrDrinking ? 11 : 13}
            fill={CREAM}
          />

          {/* ROSY BLUSH CHEEKS */}
          <ellipse
            cx="66"
            cy={headCY + 8}
            rx="8"
            ry="5.5"
            fill={PINK}
            opacity="0.75"
          />
          <ellipse
            cx="134"
            cy={headCY + 8}
            rx="8"
            ry="5.5"
            fill={PINK}
            opacity="0.75"
          />

          {/* WHISKERS */}
          <g id="kitten-subgroup-whiskers" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round">
            <line x1="62" y1={headCY + 7} x2="36" y2={headCY + 3} />
            <line x1="61" y1={headCY + 11} x2="34" y2={headCY + 11} />
            <line x1="62" y1={headCY + 15} x2="38" y2={headCY + 19} />
            <line x1="138" y1={headCY + 7} x2="164" y2={headCY + 3} />
            <line x1="139" y1={headCY + 11} x2="166" y2={headCY + 11} />
            <line x1="138" y1={headCY + 15} x2="162" y2={headCY + 19} />
          </g>

          {/* EYES */}
          <g id="kitten-subgroup-eyes" className="kitten-anim-eyes">
            {isHappy || isEatingOrDrinking ? (
              /* Happy / Eating closed content eye arcs ^ ^ */
              <g stroke={COCOA} strokeWidth="3.5" strokeLinecap="round" fill="none">
                <path d={`M 68 ${headCY} Q 78 ${headCY - 13} 88 ${headCY}`} />
                <path d={`M 112 ${headCY} Q 122 ${headCY - 13} 132 ${headCY}`} />
              </g>
            ) : isAnnoyed ? (
              /* Annoyed: narrowed slit eyes glaring */
              <g>
                <ellipse cx="78" cy={headCY - 2} rx="9" ry="3.5" fill={COCOA} />
                <ellipse cx="122" cy={headCY - 2} rx="9" ry="3.5" fill={COCOA} />
                <circle cx="76" cy={headCY - 2.5} r="1.5" fill="#FFFFFF" />
                <circle cx="120" cy={headCY - 2.5} r="1.5" fill="#FFFFFF" />
                <line x1="69" y1={headCY - 7} x2="87" y2={headCY - 4} stroke={COCOA} strokeWidth="2.5" strokeLinecap="round" />
                <line x1="131" y1={headCY - 7} x2="113" y2={headCY - 4} stroke={COCOA} strokeWidth="2.5" strokeLinecap="round" />
              </g>
            ) : isUsingLitter ? (
              /* Using litter: focused, slightly narrowed concentrated eyes */
              <g>
                <ellipse cx="78" cy={headCY - 1} rx="8.5" ry="9" fill={COCOA} />
                <ellipse cx="122" cy={headCY - 1} rx="8.5" ry="9" fill={COCOA} />
                <circle cx="76" cy={headCY - 4} r="2.8" fill="#FFFFFF" />
                <circle cx="120" cy={headCY - 4} r="2.8" fill="#FFFFFF" />
              </g>
            ) : isHiding ? (
              /* Hiding: extra wide dilated black pupils */
              <g>
                <ellipse cx="78" cy={headCY - 2} rx="11" ry="12" fill={COCOA} />
                <ellipse cx="122" cy={headCY - 2} rx="11" ry="12" fill={COCOA} />
                <circle cx="75" cy={headCY - 6} r="3" fill="#FFFFFF" />
                <circle cx="119" cy={headCY - 6} r="3" fill="#FFFFFF" />
              </g>
            ) : isHesitating ? (
              /* Hesitating: slightly wide pupils shifted sideways */
              <g>
                <ellipse cx="78" cy={headCY - 2} rx="9" ry="10" fill={COCOA} />
                <ellipse cx="122" cy={headCY - 2} rx="9" ry="10" fill={COCOA} />
                <circle cx="74" cy={headCY - 5} r="2.8" fill="#FFFFFF" />
                <circle cx="118" cy={headCY - 5} r="2.8" fill="#FFFFFF" />
              </g>
            ) : isYawning ? (
              /* Yawning: eyes squeezed shut in tight arcs with corner crinkles */
              <g stroke={COCOA} strokeWidth="3.5" strokeLinecap="round" fill="none">
                <path d={`M 68 ${headCY} Q 78 ${headCY - 7} 88 ${headCY}`} />
                <path d={`M 112 ${headCY} Q 122 ${headCY - 7} 132 ${headCY}`} />
                <path d={`M 64 ${headCY - 2} L 69 ${headCY}`} strokeWidth="2.5" />
                <path d={`M 136 ${headCY - 2} L 131 ${headCY}`} strokeWidth="2.5" />
              </g>
            ) : (
              /* Default / Idle / Walking / Playing: Big glossy shiny anime eyes */
              <g>
                <ellipse cx="78" cy={headCY - 2} rx="9.5" ry="11.5" fill={COCOA} />
                <circle cx="75" cy={headCY - 6.5} r="4" fill="#FFFFFF" />
                <circle cx="82" cy={headCY + 2} r="1.8" fill="#FFFFFF" />

                <ellipse cx="122" cy={headCY - 2} rx="9.5" ry="11.5" fill={COCOA} />
                <circle cx="119" cy={headCY - 6.5} r="4" fill="#FFFFFF" />
                <circle cx="126" cy={headCY + 2} r="1.8" fill="#FFFFFF" />
              </g>
            )}
          </g>

          {/* NOSE */}
          <polygon
            points={`100,${headCY + 10} 96,${headCY + 5} 104,${headCY + 5}`}
            fill={PINK}
            stroke={COCOA}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* MOUTH */}
          <g id="kitten-subgroup-mouth">
            {isEatingOrDrinking ? (
              /* Eating/Drinking: open mouth with pink tongue lapping down toward floor */
              <g>
                <path
                  d={`M 96 ${headCY + 13} Q 100 ${headCY + 11} 104 ${headCY + 13} Q 105 ${headCY + 19} 100 ${headCY + 21} Q 95 ${headCY + 19} 96 ${headCY + 13} Z`}
                  fill={MOUTH_INTERIOR}
                  stroke={COCOA}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d={`M 97 ${headCY + 18} Q 100 ${headCY + 26} 103 ${headCY + 18} Z`}
                  fill={PINK}
                  stroke={COCOA}
                  strokeWidth="1.5"
                />
              </g>
            ) : isMeowing ? (
              /* Meowing open mouth */
              <g>
                <path
                  d={`M 94 ${headCY + 12} Q 100 ${headCY + 9} 106 ${headCY + 12} Q 106 ${headCY + 22} 100 ${headCY + 24} Q 94 ${headCY + 22} 94 ${headCY + 12} Z`}
                  fill={MOUTH_INTERIOR}
                  stroke={COCOA}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d={`M 96 ${headCY + 19} Q 100 ${headCY + 16} 104 ${headCY + 19} Q 100 ${headCY + 23} 96 ${headCY + 19} Z`}
                  fill={PINK}
                />
              </g>
            ) : isAnnoyed || isHesitating ? (
              /* Straight flat mouth line */
              <line
                x1="94"
                y1={headCY + 14}
                x2="106"
                y2={headCY + 14}
                stroke={COCOA}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ) : isUsingLitter ? (
              /* Focused closed mouth */
              <path
                d={`M 95 ${headCY + 14} Q 100 ${headCY + 16} 105 ${headCY + 14}`}
                fill="none"
                stroke={COCOA}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            ) : isYawning ? (
              /* Yawning: tall open oval mouth with pink inside and a tiny tongue */
              <g className="kitten-anim-yawn-mouth">
                <ellipse
                  cx="100"
                  cy={headCY + 21}
                  rx="7.5"
                  ry="11"
                  fill={MOUTH_INTERIOR}
                  stroke={COCOA}
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="100"
                  cy={headCY + 18}
                  rx="5"
                  ry="5.5"
                  fill="#C45A6D"
                  opacity="0.6"
                />
                <path
                  d={`M 96.5 ${headCY + 25} Q 100 ${headCY + 22} 103.5 ${headCY + 25} Q 104.5 ${headCY + 29.5} 100 ${headCY + 31} Q 95.5 ${headCY + 29.5} 96.5 ${headCY + 25} Z`}
                  fill={PINK}
                  stroke={COCOA}
                  strokeWidth="1.2"
                />
              </g>
            ) : (
              /* Default cute "w" mouth */
              <path
                d={`M 93 ${headCY + 12} Q 96.5 ${headCY + 17} 100 ${headCY + 13.5} Q 103.5 ${headCY + 17} 107 ${headCY + 12}`}
                fill="none"
                stroke={COCOA}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}
          </g>

          {cone && <UprightConeFront headCY={headCY} COCOA={COCOA} CREAM={CREAM} />}
        </g>
      </g>

      {/* 5. FRONT PAWS */}
      <g id="kitten-group-front-paws">
        {isEatingOrDrinking ? (
          /* Eating/Drinking: front paws grounded flat, framing eating zone */
          <g className="kitten-eating-paws">
            <ellipse cx="78" cy="176" rx="10" ry="8" fill={CREAM} stroke={COCOA} strokeWidth="3" />
            <line x1="75" y1="174" x2="75" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="174" x2="80" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />

            <ellipse cx="122" cy="176" rx="10" ry="8" fill={CREAM} stroke={COCOA} strokeWidth="3" />
            <line x1="120" y1="174" x2="120" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
            <line x1="125" y1="174" x2="125" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
          </g>
        ) : (
          /* Normal front paws resting on ground */
          <g className="kitten-normal-paws">
            <g className="kitten-anim-paw-left">
              <ellipse
                cx="86"
                cy="176"
                rx="9"
                ry="8"
                fill={CREAM}
                stroke={COCOA}
                strokeWidth="3"
              />
              <line x1="83" y1="174" x2="83" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
              <line x1="88" y1="174" x2="88" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
            </g>
            <g className="kitten-anim-paw-right">
              <ellipse
                cx="114"
                cy="176"
                rx="9"
                ry="8"
                fill={CREAM}
                stroke={COCOA}
                strokeWidth="3"
              />
              <line x1="112" y1="174" x2="112" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
              <line x1="117" y1="174" x2="117" y2="182" stroke={COCOA} strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * Curled sleeping pose — Redrawn for irresistible chibi charm:
 * Plump, cozy rounded croissant loaf, sweet round nestled head,
 * peaceful sleeping eyes, tucked paws, and cozy wrapped fluffy tail.
 */
function CurledSleepingKitten({
  GINGER,
  GINGER_DARK,
  CREAM,
  PINK,
  COCOA,
  TABBY,
  cone = false,
}) {
  return (
    <g className="kitten-sleeping-root">
      {/* 1. SOFT RESTING GROUND SHADOW */}
      <ellipse
        cx="102"
        cy="166"
        rx="68"
        ry="12"
        className="pointer-events-none"
        fill="url(#cat-shadow-gradient)"
      />

      {/* 2. SLEEPING BODY WRAPPER (Gentle breathing animation) */}
      <g className="kitten-anim-sleeping-body">
        {/* Curled main body: Plump, cozy rounded croissant loaf */}
        <path
          d="M 52 144 C 48 106, 78 92, 122 94 C 158 96, 172 120, 168 146 C 164 165, 138 168, 108 166 C 74 164, 54 160, 52 144 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Tabby stripes along curled back arch */}
        <path
          d="M 112 95 Q 116 112 113 124"
          stroke={TABBY}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 132 100 Q 138 116 133 130"
          stroke={TABBY}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 150 112 Q 155 126 148 138"
          stroke={TABBY}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* FLUFFY TAIL WRAPPING SNUGLY AROUND FRONT */}
        <path
          d="M 166 140 C 172 158, 146 168, 114 168 C 84 168, 62 163, 52 153"
          fill="none"
          stroke={GINGER}
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 166 140 C 172 158, 146 168, 114 168 C 84 168, 62 163, 52 153"
          fill="none"
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Fluffy cream tail tip */}
        <path
          d="M 64 162 C 54 158, 48 152, 54 147 C 62 144, 70 152, 70 158 Z"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* TUCKED FRONT PAWS UNDER CHIN */}
        <ellipse
          cx="76"
          cy="158"
          rx="8"
          ry="6"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.5"
        />
        <line x1="74" y1="156" x2="74" y2="161" stroke={COCOA} strokeWidth="1.5" strokeLinecap="round" />
        <ellipse
          cx="92"
          cy="158"
          rx="8"
          ry="6"
          fill={CREAM}
          stroke={COCOA}
          strokeWidth="2.5"
        />
        <line x1="94" y1="156" x2="94" y2="161" stroke={COCOA} strokeWidth="1.5" strokeLinecap="round" />

        {cone && <SleepingConeBack COCOA={COCOA} />}

        {/* NESTLED HEAD */}
        <g id="kitten-sleeping-head">
          {/* Soft relaxed left ear resting gently */}
          <path
            d="M 54 116 L 36 98 L 66 102 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M 52 112 L 40 100 L 62 103 Z" fill={PINK} />

          {/* Soft relaxed right ear */}
          <path
            d="M 86 104 L 92 84 L 106 104 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M 88 100 L 93 88 L 102 101 Z" fill={PINK} />

          {/* Sweet round head nestled against paws and body */}
          <ellipse
            cx="78"
            cy="132"
            rx="33"
            ry="29"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.5"
          />

          {/* Forehead stripes */}
          <path d="M 72 107 L 73 116" stroke={TABBY} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 80 106 L 79 116" stroke={TABBY} strokeWidth="2.5" strokeLinecap="round" />

          {/* Cream muzzle */}
          <ellipse cx="78" cy="141" rx="17" ry="11" fill={CREAM} />

          {/* Soft rosy blush cheeks */}
          <ellipse cx="56" cy="136" rx="7" ry="5" fill={PINK} opacity="0.75" />
          <ellipse cx="100" cy="136" rx="7" ry="5" fill={PINK} opacity="0.75" />

          {/* Sweet peaceful sleeping eye curves (⌒ ⌒) */}
          <path
            d="M 62 132 Q 69 125 76 132"
            fill="none"
            stroke={COCOA}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M 82 132 Q 89 125 96 132"
            fill="none"
            stroke={COCOA}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Whiskers */}
          <line x1="52" y1="138" x2="34" y2="135" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="51" y1="142" x2="32" y2="142" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="102" y1="138" x2="120" y2="135" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="103" y1="142" x2="122" y2="142" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />

          {/* Tiny pink nose */}
          <polygon
            points="78,139 74,135 82,135"
            fill={PINK}
            stroke={COCOA}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Sweet content sleeping smile */}
          <path
            d="M 73 142 Q 75.5 145 78 143 Q 80.5 145 83 142"
            fill="none"
            stroke={COCOA}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {cone && <SleepingConeFront COCOA={COCOA} CREAM={CREAM} />}
      </g>
    </g>
  );
}

/**
 * Curled hiding pose:
 * The cat curls into a compact timid loaf and covers its face with its fluffy tail,
 * with big glossy dilated pupils peeking out over the tail.
 */
function CurledHidingKitten({
  GINGER,
  GINGER_DARK,
  CREAM,
  PINK,
  COCOA,
  TABBY,
}) {
  return (
    <g className="kitten-hiding-root">
      {/* 1. GROUND SHADOW */}
      <ellipse
        cx="100"
        cy="172"
        rx="64"
        ry="10"
        className="pointer-events-none"
        fill="url(#cat-shadow-gradient)"
      />

      {/* 2. CURLED BODY (Subtle timid breathing) */}
      <g className="kitten-anim-hiding-body">
        {/* Curled loaf body / back */}
        <path
          d="M 46 142 C 44 104, 70 88, 100 88 C 130 88, 156 104, 154 142 C 152 168, 134 172, 100 172 C 66 172, 48 168, 46 142 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Tabby stripes on curled back */}
        <path d="M 72 96 Q 70 108 67 118" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 100 90 L 100 102" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 128 96 Q 130 108 133 118" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* 3. HEAD & TIMID AIRPLANE EARS */}
        <g id="kitten-hiding-head">
          {/* Airplane ears */}
          <path d="M 68 106 L 34 94 L 66 84 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 64 103 L 42 94 L 63 87 Z" fill={PINK} />
          <path d="M 132 106 L 166 94 L 134 84 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 136 103 L 158 94 L 137 87 Z" fill={PINK} />

          {/* Forehead & Upper Face */}
          <ellipse cx="100" cy="116" rx="40" ry="32" fill={GINGER} />

          {/* Forehead tabby marks */}
          <path d="M 100 87 L 100 98" stroke={TABBY} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 93 89 Q 95 95 94 99" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 107 89 Q 105 95 106 99" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Timid worried brows (inner brows lifted) */}
          <path d="M 72 103 Q 78 99 86 97" stroke={COCOA} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 128 103 Q 122 99 114 97" stroke={COCOA} strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* BIG WIDE DILATED PEEKING EYES */}
          <g className="kitten-anim-hiding-eyes">
            <ellipse cx="80" cy="114" rx="11" ry="12" fill={COCOA} />
            <circle cx="77" cy="109" r="4.2" fill="#FFFFFF" />
            <circle cx="84" cy="118" r="1.8" fill="#FFFFFF" />

            <ellipse cx="120" cy="114" rx="11" ry="12" fill={COCOA} />
            <circle cx="117" cy="109" r="4.2" fill="#FFFFFF" />
            <circle cx="124" cy="118" r="1.8" fill="#FFFFFF" />
          </g>

          {/* Soft rosy blush cheeks peeking just above tail */}
          <ellipse cx="62" cy="122" rx="8" ry="5" fill={PINK} opacity="0.8" />
          <ellipse cx="138" cy="122" rx="8" ry="5" fill={PINK} opacity="0.8" />

          {/* Whiskers */}
          <line x1="56" y1="120" x2="34" y2="116" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="55" y1="124" x2="32" y2="124" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="144" y1="120" x2="166" y2="116" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="145" y1="124" x2="168" y2="124" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* 4. FLUFFY TAIL COVERING THE FACE (Clean, continuous scarf-like wrap) */}
        <g className="kitten-anim-hiding-tail">
          {/* Main thick fluffy tail covering mouth, nose and chin */}
          <path
            d="M 46 146 C 46 128, 62 122, 82 122 C 94 122, 106 122, 118 122 C 136 122, 154 126, 154 138 C 154 162, 132 172, 100 172 C 68 172, 46 162, 46 146 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Tabby stripes on the wrapping tail */}
          <path d="M 68 138 Q 72 152 70 166" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 96 136 Q 100 150 98 166" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M 120 138 Q 122 150 118 162" stroke={TABBY} strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Fluffy cream tail tip curled cozily at front */}
          <path
            d="M 124 123 C 140 123, 156 126, 154 138 C 152 148, 138 152, 126 146 C 118 142, 116 134, 124 126 Z"
            fill={CREAM}
            stroke={COCOA}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Tucked front paws peeking under tail bottom */}
          <ellipse cx="84" cy="168" rx="8" ry="4.5" fill={CREAM} stroke={COCOA} strokeWidth="2.2" />
          <ellipse cx="116" cy="168" rx="8" ry="4.5" fill={CREAM} stroke={COCOA} strokeWidth="2.2" />
        </g>
      </g>
    </g>
  );
}

/**
 * Scratching pose:
 * Cat braces its body with firmly planted hind legs, arches its back with prominent taut curve,
 * unsheathes its front claws to dig into a surface, and pulls downward in rhythmic alternating strokes.
 */
function ScratchingKitten({
  GINGER,
  GINGER_DARK,
  CREAM,
  PINK,
  COCOA,
  TABBY,
}) {
  return (
    <g className="kitten-scratching-root">
      {/* 1. GROUND SHADOW */}
      <ellipse
        cx="96"
        cy="174"
        rx="68"
        ry="8"
        className="pointer-events-none"
        fill="url(#cat-shadow-gradient)"
      />

      {/* 2. BRACED BODY WITH ARCHED BACK */}
      <g className="kitten-scratch-body-arch">
        {/* Planted hind leg (far leg) */}
        <path
          d="M 50 136 C 42 146, 44 162, 54 168 C 60 172, 66 170, 66 164 C 64 154, 60 144, 56 136 Z"
          fill={GINGER_DARK}
        />
        <ellipse cx="56" cy="169" rx="8" ry="5" fill={CREAM} stroke={COCOA} strokeWidth="2.4" />

        {/* Planted hind leg (near leg - strong braced stance) */}
        <path
          d="M 64 124 C 46 136, 46 158, 62 168 C 74 174, 84 170, 82 156 C 80 142, 74 130, 64 124 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <ellipse cx="74" cy="169" rx="10" ry="6" fill={CREAM} stroke={COCOA} strokeWidth="2.6" />
        <line x1="71" y1="166" x2="71" y2="172" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="77" y1="166" x2="77" y2="172" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />

        {/* Perky swishing tail */}
        <g className="kitten-scratch-tail">
          <path
            d="M 58 124 C 40 112, 34 86, 46 66 C 52 58, 62 64, 56 76 C 48 90, 54 110, 68 122 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M 44 70 C 40 66, 48 60, 54 64 C 58 68, 52 74, 46 74 Z"
            fill={CREAM}
            stroke={COCOA}
            strokeWidth="2.2"
          />
          <path d="M 44 84 Q 52 86 54 78" stroke={TABBY} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </g>

        {/* Taut arched torso & spine */}
        <path
          d="M 64 124 C 68 98, 92 84, 122 86 C 130 86, 136 92, 134 106 C 132 122, 126 136, 104 146 C 86 154, 72 150, 64 124 Z"
          fill={GINGER}
          stroke={COCOA}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Cream belly patch stretched taut */}
        <path
          d="M 92 146 C 114 142, 128 130, 130 110 C 124 120, 112 132, 96 140 Z"
          fill={CREAM}
        />

        {/* Tabby stripes stretching along the taut arched back */}
        <path d="M 80 92 Q 84 104 82 116" stroke={TABBY} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 98 88 Q 102 102 100 114" stroke={TABBY} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 116 88 Q 118 100 114 112" stroke={TABBY} strokeWidth="3.2" strokeLinecap="round" fill="none" />

        {/* Lifted head focused on scratching surface */}
        <g id="kitten-scratch-head">
          {/* Far ear */}
          <path d="M 120 60 L 114 36 L 134 44 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 120 56 L 117 42 L 130 47 Z" fill={PINK} />

          {/* Near ear */}
          <path d="M 142 54 L 152 30 L 164 50 Z" fill={GINGER} stroke={COCOA} strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 145 52 L 152 36 L 160 49 Z" fill={PINK} />

          {/* Head base */}
          <ellipse cx="136" cy="78" rx="31" ry="27" fill={GINGER} stroke={COCOA} strokeWidth="3.5" />

          {/* Tabby forehead markings */}
          <path d="M 134 54 L 135 64" stroke={TABBY} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 128 56 Q 130 62 129 66" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M 140 55 Q 140 62 141 66" stroke={TABBY} strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Cream muzzle */}
          <ellipse cx="148" cy="86" rx="14" ry="10" fill={CREAM} />

          {/* Focused determined eyes */}
          <ellipse cx="127" cy="74" rx="6" ry="7.5" fill={COCOA} />
          <circle cx="125" cy="71" r="2" fill="#FFFFFF" />

          <ellipse cx="146" cy="74" rx="7" ry="8.5" fill={COCOA} />
          <circle cx="144" cy="71" r="2.8" fill="#FFFFFF" />
          <circle cx="148" cy="77" r="1.2" fill="#FFFFFF" />

          {/* Determined brow lines */}
          <path d="M 122 66 L 131 68" stroke={COCOA} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 141 66 L 152 69" stroke={COCOA} strokeWidth="2.4" strokeLinecap="round" />

          {/* Pink nose */}
          <polygon points="152,82 148,79 155,79" fill={PINK} stroke={COCOA} strokeWidth="1.2" />

          {/* Determined cute mouth */}
          <path
            d="M 147 86 Q 150 89 153 86 Q 156 89 158 86"
            fill="none"
            stroke={COCOA}
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Rosy cheeks */}
          <ellipse cx="138" cy="83" rx="5" ry="3.5" fill={PINK} opacity="0.75" />
          <ellipse cx="158" cy="83" rx="5" ry="3.5" fill={PINK} opacity="0.75" />

          {/* Forward whiskers */}
          <line x1="156" y1="84" x2="168" y2="82" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="156" y1="87" x2="167" y2="89" stroke={COCOA} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </g>

      {/* 3. FRONT ARMS & UNSHEATHED SHARP CLAWS (Pulling downward in rhythmic strokes) */}
      <g id="kitten-scratch-arms-group">
        {/* Left Arm (Far arm, rhythmic downward stroke) */}
        <g className="kitten-scratch-arm-left">
          <path
            d="M 128 94 L 160 74 Q 164 72 167 76 L 162 86 L 132 104 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <ellipse cx="164" cy="76" rx="8" ry="6" fill={CREAM} stroke={COCOA} strokeWidth="2.5" />
          {/* 3 sharp unsheathed white sickle claws hooking down */}
          <path d="M 168 72 Q 174 72 176 76 Q 172 77 168 75 Z" fill="#FFFFFF" stroke={COCOA} strokeWidth="2" strokeLinejoin="round" />
          <path d="M 169 76 Q 176 77 178 82 Q 173 82 169 79 Z" fill="#FFFFFF" stroke={COCOA} strokeWidth="2" strokeLinejoin="round" />
          <path d="M 166 80 Q 172 83 174 88 Q 169 87 165 83 Z" fill="#FFFFFF" stroke={COCOA} strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* Right Arm (Near arm, rhythmic downward stroke 180deg offset) */}
        <g className="kitten-scratch-arm-right">
          <path
            d="M 126 106 L 162 86 Q 167 84 170 89 L 164 100 L 128 116 Z"
            fill={GINGER}
            stroke={COCOA}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="166" cy="90" rx="9" ry="7" fill={CREAM} stroke={COCOA} strokeWidth="2.6" />
          {/* 3 sharp unsheathed white sickle claws hooking down */}
          <path d="M 170 85 Q 177 85 180 90 Q 175 91 170 88 Z" fill="#FFFFFF" stroke={COCOA} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 171 90 Q 179 92 182 97 Q 176 97 171 93 Z" fill="#FFFFFF" stroke={COCOA} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 168 95 Q 175 99 177 104 Q 172 103 167 98 Z" fill="#FFFFFF" stroke={COCOA} strokeWidth="2.2" strokeLinejoin="round" />
        </g>

        {/* Visual scratch grooves on the vertical surface */}
        <line x1="181" y1="74" x2="181" y2="90" stroke={COCOA} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        <line x1="183" y1="82" x2="183" y2="102" stroke={COCOA} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        <line x1="179" y1="90" x2="179" y2="106" stroke={COCOA} strokeWidth="2" strokeLinecap="round" opacity="0.25" />
      </g>
    </g>
  );
}
