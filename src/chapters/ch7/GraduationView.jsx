import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../../state/GameContext.jsx';
import { CH7 } from '../../config/content.js';
import { EVENT } from '../../config/event.js';
import logoUrl from '../../assets/cat-beach-logo.svg';
import { useCatController } from '../../cat/useCatController.js';
import CatActor from '../../cat/CatActor.jsx';
import Particles from '../../components/ui/Particles.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { DevCredit } from '../../components/ui/DevCredit.jsx';
import { play } from '../../audio/sfx.js';

const GRADUATION_POINTS = {
  left: { x: 12, y: 88, facing: 'right' },
  center: { x: 50, y: 88, facing: 'right' },
};

const BUNTING_FLAGS = [
  { x: 18, y: 12, color: '#E9AE72' }, { x: 64, y: 19, color: '#DDA5AF' },
  { x: 110, y: 20, color: '#8FAF98' }, { x: 156, y: 16, color: '#91AEC6' },
  { x: 202, y: 17, color: '#E9AE72' }, { x: 248, y: 21, color: '#DDA5AF' },
  { x: 294, y: 19, color: '#8FAF98' }, { x: 336, y: 12, color: '#91AEC6' },
];

function isReducedMotionPreferred() {
  if (typeof window === 'undefined') return false;
  const mediaMatch = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const classMatch = typeof document !== 'undefined' && Boolean(document.querySelector('.reduce-motion'));
  return Boolean(mediaMatch || classMatch);
}

/**
 * GraduationView - Step 1 of Chapter 7 and persistent chapter === 8 finished screen.
 * Uses useCatController + CatActor for entrance walk-in and full cat.tap() interaction.
 */
export default function GraduationView({ onOpenGuide, onRequestReset }) {
  const { state, dispatch, actions } = useGame();
  const [entranceBurst, setEntranceBurst] = useState(0);

  const cat = useCatController({
    points: GRADUATION_POINTS,
    initialPoint: isReducedMotionPreferred() ? 'center' : 'left',
    initialBehavior: 'idle',
  });

  const catRef = useRef(cat);
  catRef.current = cat;
  const runIdRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!state.completed || state.chapter < 8) {
      dispatch({ type: actions.FINISH_GAME });
    }
  }, [state.completed, state.chapter, dispatch, actions]);

  useEffect(() => {
    const myRunId = ++runIdRef.current;
    const waitMs = (ms) =>
      new Promise((resolve) => {
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          resolve();
        }, ms);
      });

    const runEntrance = async () => {
      try {
        if (isReducedMotionPreferred()) {
          if (runIdRef.current !== myRunId) return;
          catRef.current.perform('happy', { ms: 1200, next: 'idle', bubble: 'hearts' });
          play('success');
          return;
        }

        await catRef.current.walkTo('center');
        if (runIdRef.current !== myRunId) return;

        catRef.current.perform('nudging', { ms: 550, next: 'idle' });
        await waitMs(550);
        if (runIdRef.current !== myRunId) return;

        catRef.current.perform('happy', { ms: 1400, next: 'idle', bubble: 'hearts' });
        setEntranceBurst((b) => b + 1);
        play('success');
      } catch (err) {
        if (err !== 'cancelled' && err !== 'unmounted') {
          console.error('Graduation entrance error:', err);
        }
      } finally {
        if (runIdRef.current === myRunId && timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      }
    };

    runEntrance();
    return () => {
      runIdRef.current += 1;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      catRef.current?.cancel?.();
    };
  }, []);

  const handleCatTap = (res) => {
    if (res && res !== 'walking') {
      runIdRef.current += 1;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }
    if (res === 'quick' || res === 'annoyed') {
      setEntranceBurst(0);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none bg-gradient-to-b from-[#FFF6E6] via-cream to-[#F5E4D6] space-y-2.5">
      {/* Celebration Stage: Bunting, Paw Confetti, Grown Kitten */}
      <div className="graduation-stage relative w-full h-[212px] rounded-3xl bg-gradient-to-b from-white/85 via-[#FFF8EE] to-[#F2E2D0] border-2 border-ginger/40 shadow-inner overflow-x-clip">
        <svg viewBox="0 0 360 56" className="w-full h-12 pointer-events-none select-none" aria-hidden="true">
          <path d="M -6 8 Q 90 30 180 14 Q 270 30 366 8" fill="none" stroke="#51453D" strokeWidth="2.2" strokeLinecap="round" />
          {BUNTING_FLAGS.map((flag, idx) => (
            <polygon
              key={idx}
              points={`${flag.x - 14},${flag.y} ${flag.x + 14},${flag.y} ${flag.x},${flag.y + 26}`}
              fill={flag.color}
              stroke="#51453D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        <span aria-hidden="true" className="absolute top-11 left-5 text-base opacity-65 pointer-events-none animate-confetti-drift">🐾</span>
        <span aria-hidden="true" className="absolute top-12 right-6 text-base opacity-70 pointer-events-none animate-confetti-drift">✨</span>
        <span aria-hidden="true" className="absolute bottom-12 left-8 text-sm opacity-60 pointer-events-none animate-confetti-drift">🎉</span>
        <span aria-hidden="true" className="absolute bottom-14 right-8 text-base opacity-65 pointer-events-none animate-confetti-drift">🐾</span>

        <div aria-hidden="true" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-48 h-7 rounded-[100%] bg-sage/30 border-2 border-sage/50 pointer-events-none" />

        <CatActor cat={cat} catName={state.catName} cone={false} onCatTap={handleCatTap} />

        {entranceBurst > 0 && (
          <div aria-hidden="true" className="absolute left-1/2 top-[56%] w-[159px] h-[159px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30">
            <Particles key={`grad-hearts-${entranceBurst}`} type="hearts" burst={10} onComplete={() => setEntranceBurst(0)} />
          </div>
        )}
      </div>

      {/* Graduation Message Card */}
      <Card className="p-4 bg-white/95 border-2 border-sage/50 shadow-md text-center space-y-2">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-sage/30 border border-sage/50 text-cocoa text-xs font-extrabold rounded-full">
            <span aria-hidden="true">🎓</span>
            <span>{CH7.completeBadge}</span>
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-cocoa leading-tight">{CH7.graduationTitle}</h1>
        <p className="text-xs sm:text-sm font-semibold text-cocoa/90 leading-relaxed">{CH7.graduation}</p>
        {EVENT.showLogo && (
          <div className="pt-2 border-t border-cocoa/10 flex flex-col items-center space-y-1.5">
            <img
              src={logoUrl}
              alt={EVENT.logoAlt}
              className="w-[58%] max-w-[200px] h-auto mx-auto block select-none"
            />
            <p className="text-xs font-extrabold text-cocoa/85">{CH7.eventThanks}</p>
          </div>
        )}
      </Card>

      {/* Action Buttons & Shelter Disclaimer */}
      <div className="space-y-2">
        <Button variant="sage" onClick={onOpenGuide} className="w-full py-2.5 text-sm sm:text-base font-bold shadow-sm">
          📖 {CH7.reviewGuide}
        </Button>
        <Button variant="secondary" onClick={onRequestReset} className="w-full py-2.5 text-sm sm:text-base font-bold">
          {CH7.restart}
        </Button>
        <p className="text-[11px] text-cocoa/70 text-center leading-snug px-1">{CH7.notApproval}</p>
        <DevCredit />
      </div>
    </div>
  );
}
