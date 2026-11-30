import React, { useState, useRef, useEffect } from 'react';
import { CH4, fill } from '../../config/content.js';
import { play } from '../../audio/sfx.js';

/**
 * StepChecklist - Sequential prep steps (emoji + text) tapped in order.
 * Used for carrier prep and recovery room setup in Chapter 5.
 */
export function StepChecklist({
  steps = [],
  completedCount: controlledCount,
  onStepComplete,
  onAllComplete,
  onWrongOrder,
  catName,
  disabled = false,
  className = '',
}) {
  const [internalCount, setInternalCount] = useState(0);
  const [animatingId, setAnimatingId] = useState(null);
  const timersRef = useRef([]);

  const completedCount = controlledCount !== undefined ? controlledCount : internalCount;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const handleTap = (index) => {
    if (disabled) return;
    const step = steps[index];
    if (!step || index < completedCount) return;

    if (index > completedCount) {
      const expectedStep = steps[completedCount];
      const stepLabel = fill(expectedStep?.text || '', catName);
      const lower = stepLabel ? stepLabel.charAt(0).toLowerCase() + stepLabel.slice(1) : '';
      const hint = (CH4.orderHint || 'First, {step}.').replace('{step}', lower);
      play('wrong');
      onWrongOrder?.(hint, expectedStep);
      return;
    }

    const nextCount = completedCount + 1;
    const isLast = nextCount === steps.length;

    play(isLast ? 'success' : 'pop');
    setAnimatingId(step.id);

    if (controlledCount === undefined) {
      setInternalCount(nextCount);
    }

    onStepComplete?.(index, step, nextCount);

    const animTimer = setTimeout(() => {
      setAnimatingId((curr) => (curr === step.id ? null : curr));
    }, 450);
    timersRef.current.push(animTimer);

    if (isLast) {
      onAllComplete?.();
    }
  };

  return (
    <div className={`space-y-2.5 w-full select-none ${className}`}>
      {steps.map((step, index) => {
        const isDone = index < completedCount;
        const isNext = index === completedCount;
        const isAnimating = animatingId === step.id;

        let buttonStyle = 'bg-white/80 border-cocoa/15 text-cocoa/70';
        if (isDone) {
          buttonStyle = 'bg-sage/25 border-sage text-cocoa font-bold';
        } else if (isNext) {
          buttonStyle = 'bg-white border-ginger text-cocoa font-extrabold shadow-xs hover:bg-ginger/10';
        }

        return (
          <button
            key={step.id}
            type="button"
            disabled={disabled || isDone}
            onClick={() => handleTap(index)}
            className={`w-full min-h-[52px] flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition-all duration-150 text-left ${buttonStyle} ${
              disabled || isDone ? 'cursor-default' : 'cursor-pointer active:scale-98'
            }`}
          >
            <div className="flex items-center gap-3 pr-2">
              <span
                className={`text-2xl shrink-0 transition-transform ${
                  isAnimating ? 'scale-125' : ''
                }`}
              >
                {step.emoji}
              </span>
              <span className="text-xs sm:text-sm leading-snug">
                {fill(step.text, catName)}
              </span>
            </div>

            <div className="shrink-0 flex items-center">
              {isDone ? (
                <span className="w-7 h-7 rounded-full bg-sage text-white flex items-center justify-center text-sm font-black shadow-xs animate-tick-pop">
                  ✓
                </span>
              ) : (
                <span className="w-7 h-7 rounded-full border-2 border-cocoa/20 text-cocoa/50 flex items-center justify-center text-xs font-extrabold">
                  {index + 1}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
