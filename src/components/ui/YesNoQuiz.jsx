import React, { useState } from 'react';
import { useGame } from '../../state/GameContext.jsx';
import { CH5, UI, fill } from '../../config/content.js';
import { play } from '../../audio/sfx.js';
import { Card } from './Card.jsx';
import { Button } from './Button.jsx';
import { recordQuizAttempt } from './quizHelper.js';

/**
 * YesNoQuiz - Question text + Yes / No buttons (CH5.yes / CH5.no).
 * Records first attempt via recordQuizAttempt (same RECORD_QUIZ payload as ChoiceQuiz).
 * Shows right or wrong feedback verbatim; player can tap Continue right away
 * (or optionally tap the other answer after a wrong guess).
 */
export function YesNoQuiz({
  question,
  catName,
  onContinue,
  disabled = false,
  className = '',
}) {
  const { dispatch, actions } = useGame();
  const [selected, setSelected] = useState(null); // true | false | null
  const [isContinuing, setIsContinuing] = useState(false);

  if (!question) return null;

  const hasAnswered = selected !== null;
  const isCorrect = hasAnswered && selected === question.answer;

  const handleAnswer = (value) => {
    if (disabled || isContinuing) return;
    if (hasAnswered && isCorrect) return; // lock once right answer selected

    const rightNow = value === question.answer;
    recordQuizAttempt(dispatch, actions, question.id, rightNow);

    setSelected(value);
    play(rightNow ? 'success' : 'wrong');
  };

  const handleContinueClick = () => {
    if (disabled || isContinuing || !hasAnswered) return;
    setIsContinuing(true);
    onContinue?.();
  };

  const options = [
    { value: true, label: CH5.yes },
    { value: false, label: CH5.no },
  ];

  return (
    <Card className={`p-4 sm:p-5 bg-white/95 border-2 border-cocoa/15 shadow-md space-y-4 ${className}`}>
      <h2 className="text-sm sm:text-base font-extrabold text-cocoa leading-snug text-center">
        {fill(question.text, catName)}
      </h2>

      {/* Yes / No Buttons */}
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const isChosen = selected === opt.value;
          const isChosenRight = isChosen && opt.value === question.answer;
          const isChosenWrong = isChosen && opt.value !== question.answer;

          let btnStyle =
            'border-cocoa/20 bg-cream/60 hover:border-cocoa/40 active:scale-95 text-cocoa';
          if (isChosenRight) {
            btnStyle = 'border-sage bg-sage/30 text-cocoa shadow-xs';
          } else if (isChosenWrong) {
            btnStyle = 'border-pink bg-pink/25 text-cocoa shadow-xs';
          }

          const btnLocked = disabled || isContinuing || (hasAnswered && isCorrect);

          return (
            <button
              key={String(opt.value)}
              type="button"
              disabled={btnLocked}
              onClick={() => handleAnswer(opt.value)}
              className={`min-h-[52px] px-4 py-3 rounded-2xl border-2 font-extrabold text-base flex items-center justify-center gap-2 transition-all duration-150 select-none ${btnStyle} ${
                btnLocked ? 'cursor-default pointer-events-none' : 'cursor-pointer'
              }`}
            >
              <span>{opt.label}</span>
              {isChosenRight && (
                <span className="w-5 h-5 rounded-full bg-sage text-white text-xs font-black flex items-center justify-center">
                  ✓
                </span>
              )}
              {isChosenWrong && (
                <span className="w-5 h-5 rounded-full bg-pink text-white text-xs font-black flex items-center justify-center">
                  ✕
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback + Continue */}
      {hasAnswered && (
        <div className="space-y-3 animate-fade-in">
          <div
            role="status"
            aria-live="polite"
            className={`p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-semibold leading-relaxed ${
              isCorrect
                ? 'bg-sage/20 border-sage/50 text-cocoa'
                : 'bg-pink/20 border-pink/50 text-cocoa'
            }`}
          >
            <div className="flex items-start gap-2">
              <span className="text-base select-none shrink-0">
                {isCorrect ? '💡' : '⚠️'}
              </span>
              <span className="flex-1">
                {fill(isCorrect ? question.right : question.wrong, catName)}
              </span>
            </div>
          </div>

          <Button
            variant="primary"
            disabled={disabled || isContinuing}
            onClick={handleContinueClick}
            className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </div>
      )}
    </Card>
  );
}
