import React, { useState } from 'react';
import { CH4, UI } from '../../config/content.js';
import { Modal } from '../../components/ui/Modal.jsx';
import { play } from '../../audio/sfx.js';

/**
 * WaterSheet - 3-step sequential water bowl cleaning and refill sheet.
 */
export default function WaterSheet({
  isOpen,
  onClose,
  onRefillComplete,
  onShowToast,
}) {
  const steps = CH4.water.steps || [];
  const [completedSteps, setCompletedSteps] = useState([]);
  const [activeAnim, setActiveAnim] = useState(null);

  const formatOrderHint = (stepText) => {
    if (!stepText) return '';
    const lower = stepText.charAt(0).toLowerCase() + stepText.slice(1);
    return (CH4.orderHint || 'First, {step}.').replace('{step}', lower);
  };

  const handleStepClick = (index) => {
    const currentStep = steps[index];
    if (completedSteps.includes(currentStep.id)) {
      return; // already completed
    }

    // Step index must match current progress
    if (index > completedSteps.length) {
      const requiredStep = steps[completedSteps.length];
      play('wrong');
      const msg = formatOrderHint(requiredStep.text);
      if (onShowToast) {
        onShowToast(msg);
      }
      return;
    }

    // Correct sequential step
    play('pop');
    setActiveAnim(currentStep.id);
    const nextCompleted = [...completedSteps, currentStep.id];
    setCompletedSteps(nextCompleted);

    // If step 3 (refill) completed
    if (nextCompleted.length === steps.length) {
      setTimeout(() => {
        onRefillComplete?.();
      }, 600);
    } else {
      setTimeout(() => {
        setActiveAnim(null);
      }, 500);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={CH4.waterModalTitle || 'Fresh Water Routine'}
      className="max-w-md"
    >
      <div className="space-y-4 select-none">
        <p className="text-xs sm:text-sm font-semibold text-cocoa/80 text-center">
          Follow the fresh water routine in order:
        </p>

        <div className="space-y-2.5">
          {steps.map((step, index) => {
            const isDone = completedSteps.includes(step.id);
            const isNext = index === completedSteps.length;
            const isAnimating = activeAnim === step.id;

            let buttonStyle = 'bg-white/80 border-cocoa/15 text-cocoa/70';
            if (isDone) {
              buttonStyle = 'bg-sage/25 border-sage text-cocoa font-bold';
            } else if (isNext) {
              buttonStyle = 'bg-sky/20 border-sky/80 text-cocoa font-extrabold hover:bg-sky/30 shadow-xs';
            }

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepClick(index)}
                className={`w-full min-h-[54px] flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition-all duration-150 active:scale-98 text-left ${buttonStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-2xl transition-transform ${isAnimating ? 'scale-125 animate-bounce' : ''}`}>
                    {step.emoji}
                  </span>
                  <span className="text-sm font-bold leading-tight">
                    {step.text}
                  </span>
                </div>

                <div className="flex items-center">
                  {isDone ? (
                    <span className="w-7 h-7 rounded-full bg-sage text-white flex items-center justify-center text-sm font-extrabold shadow-xs">
                      ✓
                    </span>
                  ) : (
                    <span className="w-7 h-7 rounded-full border-2 border-cocoa/20 text-cocoa/40 flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
