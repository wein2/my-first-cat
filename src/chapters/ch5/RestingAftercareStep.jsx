import React, { useState } from 'react';
import { CH5, UI, fill } from '../../config/content.js';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import RecoveryScene from './RecoveryScene.jsx';

/**
 * RestingAftercareStep - Shows the resting kitten wearing the protective cone
 * on the low soft bed, the resting note, and the verbatim 6-point aftercare card.
 */
export default function RestingAftercareStep({
  kittenSize = 159,
  catName,
  onContinue,
}) {
  const [isContinuing, setIsContinuing] = useState(false);

  const handleContinue = () => {
    if (isContinuing) return;
    setIsContinuing(true);
    onContinue?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3">
      {/* Sleeping Kitten Wearing Cone on Low Soft Bed */}
      <RecoveryScene
        hasQuietRoom
        hasSoftBed
        hasNearby
        hasCone
        isResting
        kittenSize={kittenSize}
      />

      {/* Resting Note */}
      <Card className="p-3 bg-white/95 border-2 border-sage/40 shadow-xs text-center">
        <p className="text-xs sm:text-sm font-extrabold text-cocoa leading-snug">
          {fill(CH5.sterilization.resting, catName)}
        </p>
      </Card>

      {/* Compact Verbatim Aftercare Card */}
      <Card className="p-3.5 bg-white/95 border-2 border-sky/45 shadow-md space-y-2.5">
        <h2 className="text-sm font-extrabold text-cocoa flex items-center gap-1.5">
          <span className="text-base select-none">🛡️</span>
          <span>{CH5.sterilization.aftercareTitle}</span>
        </h2>

        <ul className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
          {CH5.sterilization.aftercare.map((bullet, idx) => (
            <li
              key={idx}
              className="p-2.5 rounded-xl bg-cream/75 border border-cocoa/10 flex items-start gap-2 text-xs font-semibold text-cocoa leading-relaxed"
            >
              <span className="text-sky font-black shrink-0">•</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <Button
          variant="primary"
          disabled={isContinuing}
          onClick={handleContinue}
          className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
        >
          {UI.continue}
        </Button>
      </Card>
    </div>
  );
}
