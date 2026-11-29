import React from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { CH4, UI, fill } from '../../config/content.js';

/**
 * RestCard - Mission instructions and controls for Bedtime & Bonding.
 * Manages 4 sub-phases: prep (blanket/TV), sleeping, petting, and bond completion.
 */
export default function RestCard({
  phase = 'prep', // 'prep' | 'sleeping' | 'petting' | 'done'
  catName,
  blanketAdded = false,
  roomDimmed = false,
  onAddBlanket,
  onTurnDownTV,
  onWakeUp,
  petCount = 0,
  onContinue,
}) {
  const prepSteps = CH4.rest.prepSteps || [];
  const blanketStep = prepSteps.find((s) => s.id === 'blanket');
  const quietStep = prepSteps.find((s) => s.id === 'quiet');

  return (
    <Card className="p-4 bg-white/95 border-2 border-ginger/40 shadow-md space-y-3 animate-fade-in text-cocoa">
      {/* 1. PREP PHASE */}
      {phase === 'prep' && (
        <>
          <div className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-label="Sleep">💤</span>
            <p className="text-xs sm:text-sm font-extrabold text-cocoa leading-tight">
              {fill(CH4.rest.prompt, catName)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button
              type="button"
              variant={blanketAdded ? 'secondary' : 'primary'}
              disabled={blanketAdded}
              onClick={onAddBlanket}
              className={`py-2 px-2.5 text-xs font-bold flex items-center justify-center gap-1.5 rounded-xl border ${
                blanketAdded
                  ? 'bg-sage/20 border-sage/50 text-cocoa opacity-90'
                  : 'bg-white border-ginger/60 hover:bg-ginger/10 shadow-xs'
              }`}
            >
              <span>{blanketAdded ? '✓' : blanketStep?.emoji || '🧣'}</span>
              <span className="truncate">{blanketStep?.text || 'Add blanket'}</span>
            </Button>

            <Button
              type="button"
              variant={roomDimmed ? 'secondary' : 'primary'}
              disabled={roomDimmed}
              onClick={onTurnDownTV}
              className={`py-2 px-2.5 text-xs font-bold flex items-center justify-center gap-1.5 rounded-xl border ${
                roomDimmed
                  ? 'bg-sage/20 border-sage/50 text-cocoa opacity-90'
                  : 'bg-white border-ginger/60 hover:bg-ginger/10 shadow-xs'
              }`}
            >
              <span>{roomDimmed ? '✓' : quietStep?.emoji || '🔇'}</span>
              <span className="truncate">{quietStep?.text || 'Turn down TV'}</span>
            </Button>
          </div>
        </>
      )}

      {/* 2. SLEEPING PHASE */}
      {phase === 'sleeping' && (
        <div className="space-y-2.5 text-center">
          <p className="text-xs sm:text-sm font-bold text-cocoa leading-tight">
            {fill(CH4.rest.sleepingTap, catName)}
          </p>
          <Button
            variant="secondary"
            onClick={onWakeUp}
            className="w-full py-2.5 text-xs sm:text-sm font-bold shadow-xs border border-cocoa/20 hover:bg-cream/60"
          >
            {CH4.rest.timePasses || 'Time passes… ⏳'}
          </Button>
        </div>
      )}

      {/* 3. PETTING PHASE */}
      {phase === 'petting' && (
        <div className="space-y-2.5 text-center">
          <p className="text-xs sm:text-sm font-extrabold text-cocoa leading-tight">
            {fill(CH4.rest.wakeUp, catName)}
          </p>
          <p className="text-xs font-semibold text-cocoa/70">
            {CH4.rest.petHint}
          </p>
          {/* 3 gentle pet hearts */}
          <div className="flex items-center justify-center gap-2 pt-1" aria-label={`Gentle pets: ${petCount} of 3`}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`text-2xl transition-transform ${
                  idx < petCount ? 'scale-110' : 'opacity-40 grayscale'
                }`}
              >
                💖
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 4. BOND COMPLETED PHASE */}
      {phase === 'done' && (
        <div className="space-y-3 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl">🐱💕</span>
            <p className="text-xs sm:text-sm font-extrabold text-cocoa leading-tight">
              {fill(CH4.rest.bondDone, catName)}
            </p>
          </div>
          <Button
            variant="primary"
            onClick={onContinue}
            className="w-full py-2.5 text-sm font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </div>
      )}
    </Card>
  );
}
