import React from 'react';
import Kitten from '../../cat/Kitten.jsx';
import Particles from '../../components/ui/Particles.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { play } from '../../audio/sfx.js';
import { CH4, UI, fill } from '../../config/content.js';

/**
 * CelebrationOverlay - Celebratory modal displayed when all 5 daily missions are completed.
 * Features existing Kitten component with happy behavior, particles, 5 checked chips, and Continue button.
 */
export default function CelebrationOverlay({
  catName,
  onContinue,
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa/50 backdrop-blur-xs animate-fade-in select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Daily missions celebration"
    >
      {/* Background celebration particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Particles type="stars" burst={12} behavior="happy" />
        <Particles type="hearts" burst={8} behavior="happy" />
      </div>

      <Card className="relative max-w-sm w-full bg-white/95 border-4 border-ginger/50 rounded-3xl p-5 shadow-2xl space-y-4 text-center overflow-hidden z-10">
        {/* Happy Kitten Actor */}
        <div
          role="button"
          tabIndex={0}
          aria-label={`Pet ${catName && catName.trim() ? catName.trim() : 'your kitten'}`}
          onClick={() => play('purr')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              play('purr');
            }
          }}
          className="w-28 h-28 mx-auto relative flex items-center justify-center rounded-2xl cursor-pointer"
        >
          <Kitten
            behavior="happy"
            size={120}
            className="w-full h-full"
          />
        </div>

        {/* Title & Celebration Copy */}
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 bg-ginger/20 text-cocoa text-xs font-extrabold rounded-full">
            Day 1 Complete! 🎉
          </span>
          <p className="text-xs sm:text-sm font-bold text-cocoa leading-relaxed px-2">
            {fill(CH4.allDone, catName)}
          </p>
        </div>

        {/* 5 Completed Mission Chips */}
        <div className="grid grid-cols-2 gap-1.5 text-left pt-1">
          {CH4.missions.map((mission) => (
            <div
              key={mission.id}
              className="flex items-center gap-1.5 p-2 rounded-xl bg-sage/15 border border-sage/40 text-cocoa text-xs font-bold"
            >
              <span className="text-sm">{mission.emoji}</span>
              <span className="truncate flex-1">{mission.label}</span>
              <span className="text-sage font-extrabold text-sm">✓</span>
            </div>
          ))}
        </div>

        {/* Continue Button to Complete Chapter */}
        <Button
          variant="primary"
          onClick={onContinue}
          className="w-full py-3 text-base font-extrabold shadow-md"
        >
          {UI.continue}
        </Button>
      </Card>
    </div>
  );
}
