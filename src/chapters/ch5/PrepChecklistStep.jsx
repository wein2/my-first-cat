import React, { useState, useEffect, useRef } from 'react';
import { CH5, UI, fill } from '../../config/content.js';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { StepChecklist } from '../../components/ui/StepChecklist.jsx';
import { FeedbackToast } from '../../components/ui/FeedbackToast.jsx';

/**
 * PrepChecklistStep - Persisted wrapper for Carrier Prep and Recovery Prep.
 * Supports controlled completedCount backed by state.step so refreshing at any
 * sub-step restores the exact visual state.
 */
export default function PrepChecklistStep({
  prompt,
  steps,
  completedCount = 0,
  onStepAdvance,
  catName,
  requireContinue = false,
  delayMs = 700,
  onComplete,
  renderVisual,
}) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const timerRef = useRef(null);

  const allDone = completedCount >= steps.length;

  useEffect(() => {
    setIsTransitioning(false);
  }, [completedCount]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleStepComplete = (_, __, nextCount) => {
    onStepAdvance?.(nextCount);

    if (nextCount >= steps.length && !requireContinue) {
      setIsTransitioning(true);
      timerRef.current = setTimeout(() => {
        setIsTransitioning(false);
        onComplete?.();
      }, delayMs);
    }
  };

  const handleContinueClick = () => {
    if (isTransitioning || !allDone) return;
    setIsTransitioning(true);
    onComplete?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none space-y-3">
      <FeedbackToast
        message={toastMessage}
        type="retry"
        onClose={() => setToastMessage(null)}
      />

      <Card className="p-3.5 text-center bg-white/90 border-2 border-cocoa/10 shadow-xs space-y-1">
        <h1 className="text-sm sm:text-base font-extrabold text-cocoa leading-snug">
          {fill(prompt, catName)}
        </h1>
        <p className="text-xs font-semibold text-cocoa/65">
          {CH5.checklistHint}
        </p>
      </Card>

      {renderVisual(completedCount)}

      <div className="space-y-2.5">
        <StepChecklist
          steps={steps}
          completedCount={completedCount}
          catName={catName}
          disabled={isTransitioning || allDone}
          onStepComplete={handleStepComplete}
          onWrongOrder={(hint) => setToastMessage(hint)}
        />

        {requireContinue && allDone && (
          <Button
            variant="primary"
            disabled={isTransitioning}
            onClick={handleContinueClick}
            className="w-full py-3 text-sm sm:text-base font-bold shadow-md animate-fade-in"
          >
            {UI.continue}
          </Button>
        )}
      </div>
    </div>
  );
}
