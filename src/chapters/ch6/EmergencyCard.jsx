import React, { useState } from 'react';
import { CH6, UI } from '../../config/content.js';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';

/**
 * EmergencyCard - Step 4 of Chapter 6.
 * Renders CH6.emergencyCard verbatim (6 urgent items, advice list, never, disclaimer)
 * plus "Open Emergency help" button (opens global EmergencyModal) and Continue -> COMPLETE_CHAPTER(6).
 */
export default function EmergencyCard({
  onOpenEmergency,
  onContinue,
}) {
  const [isContinuing, setIsContinuing] = useState(false);
  const card = CH6.emergencyCard;

  const handleContinue = () => {
    if (isContinuing) return;
    setIsContinuing(true);
    onContinue?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none space-y-3.5">
      {/* 6 Urgent Signs */}
      <Card className="p-4 bg-pink/20 border-2 border-pink shadow-md space-y-2.5">
        <h1 className="text-sm sm:text-base font-extrabold text-cocoa flex items-center gap-2 leading-snug">
          <span className="text-lg select-none">🚨</span>
          <span>{card.title}</span>
        </h1>
        <ul className="space-y-1.5">
          {card.items.map((item, idx) => (
            <li
              key={idx}
              className="p-2 rounded-xl bg-white/85 border border-pink/40 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-cocoa"
            >
              <span className="text-base select-none shrink-0">{item.emoji}</span>
              <span className="leading-snug">{item.text}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Advice List */}
      <Card className="p-4 bg-white/95 border-2 border-cocoa/15 shadow-xs space-y-2">
        <h2 className="text-xs sm:text-sm font-extrabold text-cocoa">
          {card.adviceTitle}
        </h2>
        <ul className="space-y-1.5">
          {card.advice.map((line, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs font-semibold text-cocoa/90 leading-relaxed"
            >
              <span className="text-ginger font-black shrink-0">•</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Never Warning */}
      <div className="p-3.5 rounded-2xl bg-ginger/25 border-2 border-ginger/60 text-xs sm:text-sm font-extrabold text-cocoa leading-relaxed">
        ⚠️ {card.never}
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-cocoa/70 text-center italic px-2 leading-relaxed">
        {card.disclaimer}
      </p>

      {/* Actions */}
      <div className="space-y-2 pt-1">
        <Button
          variant="emergency"
          onClick={onOpenEmergency}
          className="w-full py-3 text-sm sm:text-base font-bold shadow-sm"
        >
          🚨 {CH6.openEmergencyHelp}
        </Button>

        <Button
          variant="primary"
          disabled={isContinuing}
          onClick={handleContinue}
          className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
        >
          {UI.continue}
        </Button>
      </div>
    </div>
  );
}
