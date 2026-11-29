import React, { useState, useRef, useEffect } from 'react';
import { useGame } from '../../state/GameContext.jsx';
import { play } from '../../audio/sfx.js';
import { fill } from '../../config/content.js';

/**
 * ChoiceQuiz - Reusable multiple choice quiz component for Chapters 3, 4, 5, 6.
 * 
 * Props:
 * - choices: Array of { id, text, correct, feedback, emoji? }
 * - onCorrect: (choice) => void
 * - quizId: optional string identifier for state.quiz persistence
 * - disabled: optional boolean
 * - catName: optional kitten name for {name} replacement
 * - className: optional classes
 */
export function ChoiceQuiz({
  choices = [],
  onCorrect,
  quizId,
  disabled = false,
  catName,
  className = '',
}) {
  const { dispatch, actions } = useGame();
  const [selectedId, setSelectedId] = useState(null);
  const [wrongIds, setWrongIds] = useState([]);
  const [isSolved, setIsSolved] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [feedbackType, setFeedbackType] = useState('info');

  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const handleSelect = (choice) => {
    if (disabled || isSolved) return;

    // Record first attempt if quizId provided
    if (quizId) {
      dispatch({
        type: actions.RECORD_QUIZ,
        payload: {
          questionId: quizId,
          correct: choice.correct,
        },
      });
    }

    const choiceFeedback = fill(choice.feedback, catName);

    if (choice.correct) {
      setSelectedId(choice.id);
      setIsSolved(true);
      setFeedback(choiceFeedback);
      setFeedbackType('success');
      play('success');
      onCorrect?.(choice);
    } else {
      setWrongIds((prev) => (prev.includes(choice.id) ? prev : [...prev, choice.id]));
      setFeedback(choiceFeedback);
      setFeedbackType('wrong');
      play('wrong');
    }
  };

  return (
    <div className={`space-y-3 w-full ${className}`}>
      {/* Choice Buttons */}
      <div className="space-y-2.5">
        {choices.map((choice) => {
          const isWrong = wrongIds.includes(choice.id);
          const isCurrentCorrect = isSolved && selectedId === choice.id;

          let buttonStyle =
            'border-cocoa/20 bg-white/90 hover:border-cocoa/40 active:scale-95 text-cocoa';
          if (isCurrentCorrect) {
            buttonStyle = 'border-sage bg-sage/25 shadow-xs text-cocoa';
          } else if (isWrong) {
            buttonStyle = 'border-pink/70 bg-pink/20 text-cocoa';
          }

          return (
            <button
              key={choice.id}
              type="button"
              disabled={disabled || isSolved}
              onClick={() => handleSelect(choice)}
              className={`w-full text-left p-3.5 min-h-[52px] rounded-2xl border-2 transition-all duration-150 flex items-center justify-between gap-3 text-sm font-semibold select-none ${buttonStyle} ${
                disabled || isSolved ? 'cursor-default pointer-events-none' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-center gap-2.5 flex-1 leading-snug">
                {choice.emoji && <span className="text-xl shrink-0">{choice.emoji}</span>}
                <span>{fill(choice.text, catName)}</span>
              </div>

              {/* Status Badge */}
              {isCurrentCorrect && (
                <span className="shrink-0 w-6 h-6 rounded-full bg-sage text-white text-xs font-black flex items-center justify-center shadow-xs">
                  ✓
                </span>
              )}
              {isWrong && !isCurrentCorrect && (
                <span className="shrink-0 w-6 h-6 rounded-full bg-pink text-white text-xs font-black flex items-center justify-center shadow-xs">
                  ✕
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Inline Educational Feedback Banner */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`p-3.5 rounded-2xl border-2 text-xs font-semibold leading-relaxed animate-fade-in ${
            feedbackType === 'success'
              ? 'bg-sage/15 border-sage/40 text-cocoa'
              : 'bg-pink/15 border-pink/40 text-cocoa'
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-base select-none shrink-0">
              {feedbackType === 'success' ? '💡' : '⚠️'}
            </span>
            <span className="flex-1">{feedback}</span>
          </div>
        </div>
      )}
    </div>
  );
}
