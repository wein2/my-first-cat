import React, { useState, useRef, useEffect } from 'react';
import { useGame } from '../../state/GameContext.jsx';
import { CH3, UI, fill } from '../../config/content.js';
import Room from '../../room/Room.jsx';
import { ChoiceQuiz } from '../../components/ui/ChoiceQuiz.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { FeedbackToast } from '../../components/ui/FeedbackToast.jsx';
import { play } from '../../audio/sfx.js';

export default function ScaredKittenStep({ onComplete }) {
  const { state, dispatch, actions } = useGame();
  const isSettled = Boolean(state.home?.settled);

  const [emerging, setEmerging] = useState(false);
  const [showLesson, setShowLesson] = useState(isSettled);
  const [toastMessage, setToastMessage] = useState(null);
  const [isFinishing, setIsFinishing] = useState(false);

  const catRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  // Double-kitten guard per Change 1:
  // hidingBox = (emerging || state.home.settled) ? 'vacant' : 'occupied'.
  const roomObjects = {
    ...state.objects,
    hidingBox: emerging || isSettled ? 'vacant' : 'occupied',
  };

  // Tapping hiding box or kitten shows patience message
  const handleObjectTap = (objectId) => {
    if (objectId === 'hidingBox' || !isSettled) {
      setToastMessage(fill(CH3.hidingTapMessage, state.catName));
    }
  };

  const handleQuizCorrect = () => {
    setShowLesson(true);

    // After ~1.5s delay, kitten emerges from hiding box and walks home
    const emergeTimer = setTimeout(() => {
      // 1. Instantly set hidingBox to 'vacant' before walking starts
      setEmerging(true);

      // 2. Controller drives kitten emergence (walking from hidingBox to home)
      if (catRef.current) {
        catRef.current
          .walkTo('home')
          .then(() => {
            // Arrived at home: idle, hearts, settled
            play('success');
            catRef.current?.perform('happy', { ms: 1200, bubble: 'hearts' });
            dispatch({ type: actions.SET_SETTLED, payload: true });
          })
          .catch((err) => {
            if (err !== 'cancelled') console.error('Emergence walk cancelled/error:', err);
          });
      }
    }, 1500);

    timersRef.current.push(emergeTimer);
  };

  const handleContinue = () => {
    if (isFinishing) return;
    setIsFinishing(true);
    onComplete?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 space-y-3 select-none w-full max-w-md mx-auto">
      <FeedbackToast
        message={toastMessage}
        type="success"
        onClose={() => setToastMessage(null)}
      />

      {/* Header Intro */}
      {!isSettled && (
        <Card className="p-3 text-center bg-white/90 border-2 border-cocoa/10 shadow-xs">
          <h1 className="text-sm font-extrabold text-cocoa leading-tight">
            {fill(CH3.scaredIntro, state.catName)}
          </h1>
        </Card>
      )}

      {/* Room Scene with Kitten & Hiding Box */}
      <div className="relative w-full">
        <Room
          objects={roomObjects}
          initialPoint={isSettled ? 'home' : 'hidingBox'}
          initialBehavior={isSettled ? 'idle' : 'hiding'}
          activeObjectId={isSettled ? null : 'hidingBox'}
          catRef={catRef}
          catName={state.catName}
          onObjectTap={handleObjectTap}
          className="shadow-md"
        />
      </div>

      {/* When already settled: Show educational lesson and Continue button (Change 6) */}
      {isSettled ? (
        <Card className="p-4 bg-white/95 border-2 border-sage/50 shadow-md space-y-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💕</span>
            <h2 className="text-sm font-extrabold text-cocoa">
              {fill(CH3.settledTitle, state.catName)}
            </h2>
          </div>
          <p className="text-xs font-semibold text-cocoa/80 leading-relaxed bg-sage/15 p-2.5 rounded-xl border border-sage/30">
            {CH3.scaredLesson}
          </p>
          <Button
            variant="primary"
            disabled={isFinishing}
            onClick={handleContinue}
            className="w-full py-2.5 text-sm font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </Card>
      ) : (
        /* When not settled: Choice Quiz (or Lesson during emergence) */
        <div className="space-y-3">
          {showLesson && (
            <Card className="p-3.5 bg-sage/15 border-2 border-sage/40 shadow-xs animate-fade-in">
              <p className="text-xs font-semibold text-cocoa leading-relaxed">
                {CH3.scaredLesson}
              </p>
            </Card>
          )}

          {!showLesson && (
            <ChoiceQuiz
              choices={CH3.scaredChoices}
              quizId="ch3_scared"
              catName={state.catName}
              onCorrect={handleQuizCorrect}
              disabled={emerging}
            />
          )}
        </div>
      )}
    </div>
  );
}
