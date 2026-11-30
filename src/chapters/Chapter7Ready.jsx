import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { CH7, fill } from '../config/content.js';
import Kitten from '../cat/Kitten.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { play } from '../audio/sfx.js';
import GraduationView from './ch7/GraduationView.jsx';

/**
 * Chapter7Ready - Chapter 7 (Ready to Adopt) & Finished Screen (chapter === 8)
 * - Step 0: 10-item commitment checklist with hopping corner kitten + gated "I promise" button
 * - Step 1 / chapter === 8: GraduationView celebration screen
 */
export default function Chapter7Ready({ onOpenGuide, onRequestReset }) {
  const { state, dispatch, actions } = useGame();
  const isGraduation = state.chapter >= 8 || state.completed || (state.step || 0) >= 1;

  const [isHopping, setIsHopping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hopTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (hopTimerRef.current) {
        clearTimeout(hopTimerRef.current);
      }
    };
  }, []);

  if (isGraduation) {
    return (
      <GraduationView
        onOpenGuide={onOpenGuide}
        onRequestReset={onRequestReset}
      />
    );
  }

  const checklist = state.checklist || [];
  const tickedCount = CH7.checklist.filter((item) => checklist.includes(item.id)).length;
  const allChecked = tickedCount === CH7.checklist.length;

  const handleToggleItem = (id) => {
    if (isSubmitting) return;
    const wasChecked = checklist.includes(id);
    dispatch({ type: actions.TOGGLE_CHECKLIST, payload: id });

    if (!wasChecked) {
      play('pop');
      setIsHopping(false);
      if (hopTimerRef.current) {
        clearTimeout(hopTimerRef.current);
      }
      // Restart hop on next frame if rapid-ticking multiple rows
      hopTimerRef.current = setTimeout(() => {
        setIsHopping(true);
        hopTimerRef.current = setTimeout(() => {
          setIsHopping(false);
          hopTimerRef.current = null;
        }, 480);
      }, 16);
    }
  };

  const handlePromise = () => {
    if (!allChecked || isSubmitting) return;
    setIsSubmitting(true);
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 7 });
    dispatch({ type: actions.FINISH_GAME });
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3">
      {/* Header Banner with Small Corner Kitten */}
      <Card className="p-3.5 bg-white/95 border-2 border-sage/45 shadow-sm flex items-center justify-between gap-3">
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sage/25 text-[11px] font-extrabold text-cocoa">
            <span aria-hidden="true">🎓</span>
            <span>{tickedCount}/{CH7.checklist.length}</span>
          </div>
          <h1 className="text-sm sm:text-base font-extrabold text-cocoa leading-snug">
            {fill(CH7.intro, state.catName)}
          </h1>
        </div>

        {/* Small Corner Kitten (hops happily on each tick, cone = false) */}
        <div
          className={`shrink-0 flex items-center justify-center ${
            isHopping ? 'animate-kitten-hop' : ''
          }`}
        >
          <Kitten behavior={isHopping ? 'happy' : 'idle'} size={72} cone={false} />
        </div>
      </Card>

      {/* 10 Tappable Commitment Rows with Round Checkboxes */}
      <div className="space-y-2" role="group" aria-label={fill(CH7.intro, state.catName)}>
        {CH7.checklist.map((item) => {
          const isChecked = checklist.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              disabled={isSubmitting}
              onClick={() => handleToggleItem(item.id)}
              className={`w-full min-h-[52px] px-3.5 py-2.5 rounded-2xl border-2 text-left flex items-center gap-3 transition-all duration-150 active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cocoa/40 ${
                isChecked
                  ? 'bg-sage/25 border-sage shadow-xs'
                  : 'bg-white/85 border-cocoa/15 hover:border-cocoa/30 hover:bg-white'
              }`}
            >
              {/* Round Checkbox */}
              <span
                aria-hidden="true"
                className={`w-6 h-6 rounded-full border-2 shrink-0 inline-flex items-center justify-center text-xs font-black transition-colors ${
                  isChecked
                    ? 'bg-sage border-cocoa text-cocoa'
                    : 'bg-cream border-cocoa/35 text-transparent'
                }`}
              >
                {isChecked && <span className="animate-tick-pop">✓</span>}
              </span>

              <span className="text-xs sm:text-sm font-bold text-cocoa leading-snug">
                {item.text}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gated "I promise" Button */}
      <div className="pt-1 pb-2">
        <Button
          variant="primary"
          disabled={!allChecked || isSubmitting}
          onClick={handlePromise}
          className="w-full py-3.5 text-base font-extrabold shadow-md"
        >
          {CH7.promiseButton}
        </Button>
      </div>
    </div>
  );
}
