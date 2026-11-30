import React from 'react';
import Kitten from '../../cat/Kitten.jsx';
import Particles from '../../components/ui/Particles.jsx';
import WaterBowl from '../../room/objects/WaterBowl.jsx';
import LitterTray from '../../room/objects/LitterTray.jsx';

/**
 * RecoveryScene - Cozy quiet recovery room vignette for Chapter 5 sterilization aftercare.
 * Reflects prep progress (quietRoom, softBed, nearby water + litter, cone) and renders
 * the grown kitten (awake during prep; sleeping on the low soft bed during resting).
 */
export default function RecoveryScene({
  hasQuietRoom = false,
  hasSoftBed = false,
  hasNearby = false,
  hasCone = false,
  isResting = false,
  kittenSize = 159,
}) {
  const prepKittenPx = Math.round(kittenSize * 0.72);

  return (
    <div
      className="relative w-full aspect-[16/10] rounded-3xl border-3 border-cocoa/20 shadow-md overflow-hidden bg-cream select-none"
      aria-label="Calm recovery room"
    >
      {/* Wall & Floor */}
      <div
        className={`absolute inset-0 transition-colors duration-300 ${
          hasQuietRoom || isResting ? 'bg-[#EFE6D8]' : 'bg-[#FBF8F1]'
        }`}
      >
        <div className="absolute top-[46%] inset-x-0 bottom-0 bg-[#E6D5C3] border-t-2 border-cocoa/15" />

        {(hasQuietRoom || isResting) && (
          <div className="absolute top-2.5 left-3 px-2.5 py-1 rounded-xl bg-white/85 border border-cocoa/15 text-xs font-bold text-cocoa flex items-center gap-1 shadow-xs">
            <span>🚪</span>
            <span>🌙</span>
          </div>
        )}
      </div>

      {/* Step 3: Water and clean litter close by (drawn behind kitten) */}
      {(hasNearby || isResting) && (
        <>
          <div
            className="absolute pointer-events-none"
            style={{ left: '15%', top: '73%', width: '15%', transform: 'translate(-50%, -50%)' }}
          >
            <WaterBowl state="full" />
          </div>
          <div
            className="absolute pointer-events-none"
            style={{ left: '84%', top: '74%', width: '24%', transform: 'translate(-50%, -50%)' }}
          >
            <LitterTray state="clean" />
          </div>
        </>
      )}

      {/* Step 2: Low, soft floor bed (no jumping required) */}
      {(hasSoftBed || isResting) && (
        <div
          className="absolute pointer-events-none flex items-center justify-center"
          style={{
            left: '49%',
            top: '77%',
            width: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <svg viewBox="0 0 180 72" className="w-full h-auto overflow-visible">
            <ellipse cx="90" cy="54" rx="82" ry="14" fill="#51453D" opacity="0.18" />
            <ellipse cx="90" cy="44" rx="78" ry="20" fill="#DDA5AF" stroke="#51453D" strokeWidth="3" />
            <ellipse cx="90" cy="42" rx="64" ry="14" fill="#F7F1E5" stroke="#51453D" strokeWidth="2" />
            <path
              d="M 34 42 C 44 54, 72 56, 80 48 C 84 42, 68 36, 48 35 Z"
              fill="#8FAF98"
              stroke="#51453D"
              strokeWidth="2"
            />
          </svg>
        </div>
      )}

      {/* Grown Kitten (awake during prep; sleeping on low soft bed during resting) */}
      {isResting ? (
        <div
          className="absolute z-20 flex items-center justify-center"
          style={{
            left: '49%',
            top: '58%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Particles type="zzz" burst={3} behavior="sleeping" />
          <Kitten behavior="sleeping" size={kittenSize} cone={hasCone} />
        </div>
      ) : (
        <div
          className="absolute z-20 flex items-center justify-center"
          style={{
            left: '49%',
            top: '53%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Kitten behavior="idle" size={prepKittenPx} cone={hasCone} />
        </div>
      )}
    </div>
  );
}
