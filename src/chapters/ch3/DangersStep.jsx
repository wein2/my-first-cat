import React, { useState, useRef, useEffect } from 'react';
import { useGame } from '../../state/GameContext.jsx';
import { CH3, UI, fill } from '../../config/content.js';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { FeedbackToast } from '../../components/ui/FeedbackToast.jsx';
import { play } from '../../audio/sfx.js';

export default function DangersStep({ onComplete }) {
  const { state, dispatch, actions } = useGame();
  const dangersFound = state.home?.dangersFound || [];

  const [toastMessage, setToastMessage] = useState(null);
  const [toastType, setToastType] = useState('success');
  const [activeFeedback, setActiveFeedback] = useState(null);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const totalDangerous = CH3.dangerObjects.filter((o) => o.dangerous).length;
  const isAllDangersFound = dangersFound.length >= totalDangerous;

  const handleObjectTap = (obj) => {
    if (isAdvancing) return;

    if (obj.dangerous) {
      // Finding a dangerous item
      if (!dangersFound.includes(obj.id)) {
        dispatch({ type: actions.FIND_DANGER, payload: obj.id });
      }
      play('success'); // Per prompt change 3
      setActiveFeedback({
        label: obj.label,
        emoji: obj.emoji,
        feedback: obj.feedback,
        type: 'danger',
      });
      setToastMessage(`⚠️ ${obj.feedback}`);
      setToastType('wrong');
    } else {
      // Tapping a safe item
      play('pop'); // Per prompt change 3
      setActiveFeedback({
        label: obj.label,
        emoji: obj.emoji,
        feedback: obj.feedback,
        type: 'safe',
      });
      setToastMessage(`✓ ${obj.feedback}`);
      setToastType('success');
    }
  };

  const handleContinue = () => {
    if (isAdvancing) return;
    setIsAdvancing(true);
    onComplete?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 space-y-3.5 select-none w-full max-w-md mx-auto">
      <FeedbackToast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />

      {/* Header & Progress */}
      <Card className="p-3 text-center bg-white/90 border-2 border-cocoa/10 shadow-xs space-y-1">
        <h1 className="text-sm font-extrabold text-cocoa leading-tight">
          {fill(CH3.dangerIntro, state.catName)}
        </h1>
        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          <span className="text-xs font-black text-cocoa/80">
            {CH3.dangersFoundCount
              .replace('{found}', dangersFound.length)
              .replace('{total}', totalDangerous)}
          </span>
          <div className="flex gap-1 ml-1">
            {Array.from({ length: totalDangerous }).map((_, idx) => (
              <span
                key={idx}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx < dangersFound.length ? 'bg-pink scale-110 shadow-xs' : 'bg-cocoa/20'
                }`}
              />
            ))}
          </div>
        </div>
      </Card>

      {/* 6 Object Cards Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {CH3.dangerObjects.map((obj) => {
          const isDangerFound = obj.dangerous && dangersFound.includes(obj.id);

          let cardStyle =
            'border-cocoa/15 bg-white/90 hover:border-cocoa/30 active:scale-95 text-cocoa';
          if (isDangerFound) {
            cardStyle = 'border-pink/80 bg-pink/25 shadow-xs text-cocoa';
          }

          return (
            <button
              key={obj.id}
              type="button"
              disabled={isAdvancing}
              onClick={() => handleObjectTap(obj)}
              className={`relative flex flex-col items-center justify-center p-3 rounded-2xl border-2 min-h-[96px] text-center transition-all duration-150 ${cardStyle}`}
            >
              {isDangerFound && (
                <span className="absolute top-2 right-2 text-xs font-bold px-1.5 py-0.5 rounded-full bg-pink text-white shadow-xs">
                  ⚠️
                </span>
              )}
              <span className="text-3xl mb-1 select-none">{obj.emoji}</span>
              <span className="text-xs font-extrabold text-cocoa leading-snug">
                {obj.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Educational Feedback Card */}
      {activeFeedback && !isAllDangersFound && (
        <Card
          className={`p-3 rounded-2xl border-2 text-xs font-medium leading-relaxed animate-fade-in ${
            activeFeedback.type === 'danger'
              ? 'bg-pink/15 border-pink/40 text-cocoa'
              : 'bg-sage/15 border-sage/40 text-cocoa'
          }`}
        >
          <div className="flex items-start gap-2">
            <span className="text-base select-none shrink-0">{activeFeedback.emoji}</span>
            <div className="space-y-0.5">
              <span className="font-extrabold block text-cocoa text-[11px]">
                {activeFeedback.label}
              </span>
              <span className="text-cocoa/90">{activeFeedback.feedback}</span>
            </div>
          </div>
        </Card>
      )}

      {/* Completion Section */}
      {isAllDangersFound && (
        <Card className="p-4 bg-white/95 border-2 border-sage/50 shadow-md space-y-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <h2 className="text-sm font-extrabold text-cocoa">{CH3.dangerDone}</h2>
          </div>
          <p className="text-xs font-semibold text-cocoa/80 leading-relaxed bg-sage/15 p-2.5 rounded-xl border border-sage/30">
            {CH3.windowsEmphasis}
          </p>
          <Button
            variant="primary"
            disabled={isAdvancing}
            onClick={handleContinue}
            className="w-full py-2.5 text-sm font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </Card>
      )}
    </div>
  );
}
