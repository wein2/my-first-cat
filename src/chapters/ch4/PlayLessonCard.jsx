import React from 'react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { UI } from '../../config/content.js';

/**
 * PlayLessonCard - Educational summary shown after 3 successful toy catches.
 * Highlights optional scratching post bonus and allows advancing via Continue button.
 */
export default function PlayLessonCard({
  lessons = [],
  scratchOptional = '',
  scratchBonusDone = false,
  onContinue,
}) {
  return (
    <Card className="p-4 bg-white/95 border-2 border-ginger/50 shadow-md space-y-3 animate-fade-in">
      <div className="flex items-center gap-2">
        <span className="text-2xl" role="img" aria-label="Feather toy">🪶</span>
        <h3 className="text-sm font-extrabold text-cocoa">
          Play Time Routine
        </h3>
      </div>

      {/* 4 Lessons */}
      <div className="space-y-1.5 text-xs font-medium text-cocoa">
        {lessons.map((lesson, idx) => (
          <div
            key={idx}
            className="p-2 rounded-xl flex items-start gap-2 bg-cream/60 border border-cocoa/10"
          >
            <span className="text-sm">•</span>
            <span className="leading-tight">{lesson}</span>
          </div>
        ))}
      </div>

      {/* Optional Scratching Post Bonus Callout */}
      <div
        className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-colors ${
          scratchBonusDone
            ? 'bg-sage/20 border-sage/50 text-cocoa font-bold'
            : 'bg-ginger/15 border-ginger/40 text-cocoa font-semibold'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">{scratchBonusDone ? '✨' : '🪵'}</span>
          <span>{scratchBonusDone ? 'Bonus completed: Scratching post used!' : scratchOptional}</span>
        </div>
        {scratchBonusDone && (
          <span className="px-2 py-0.5 bg-sage text-white text-[10px] font-extrabold rounded-full">
            ✓ Done
          </span>
        )}
      </div>

      {/* Continue Button */}
      <Button
        variant="primary"
        onClick={onContinue}
        className="w-full py-2.5 text-sm font-bold shadow-md"
      >
        {UI.continue}
      </Button>
    </Card>
  );
}
