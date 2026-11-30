import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CH5, UI } from '../../config/content.js';
import Room from '../../room/Room.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { play } from '../../audio/sfx.js';

const LOCAL_ROOM_OBJECTS = {
  foodBowl: 'empty',
  waterBowl: 'full',
  litterTray: 'clean',
  bed: 'vacant',
  toy: 'stationary',
  hidingBox: 'vacant',
};

// 3 open floor points across the room for restless pacing
const PACE_POINTS = ['home', 'toy', 'bedFront'];

function isReducedMotionPreferred() {
  if (typeof window === 'undefined') return false;
  const mediaMatch =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const classMatch =
    typeof document !== 'undefined' && document.querySelector('.reduce-motion') !== null;
  return Boolean(mediaMatch || classMatch);
}

/**
 * SterilizationIntroStep - Non-interactive home Room (local object state) where the
 * maturing kitten paces between 3 open floor points, performing 'meowing' (~800 ms)
 * at each turn. Uses try/finally + runId cancellation with zero stray timers.
 */
export default function SterilizationIntroStep({ catName, onContinue }) {
  const [catReady, setCatReady] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);

  const catRef = useRef(null);
  const runIdRef = useRef(0);
  const timerRef = useRef(null);

  const stopPaceLoop = useCallback(() => {
    runIdRef.current += 1;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    catRef.current?.cancel?.();
  }, []);

  useEffect(() => {
    if (!catReady || !catRef.current) return undefined;

    const myRunId = ++runIdRef.current;

    const waitMs = (ms) =>
      new Promise((resolve) => {
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          resolve();
        }, ms);
      });

    const runPaceLoop = async () => {
      let idx = 0;
      try {
        while (runIdRef.current === myRunId) {
          const cat = catRef.current;
          if (!cat) break;

          const targetPoint = PACE_POINTS[idx % PACE_POINTS.length];
          idx += 1;

          await cat.walkTo(targetPoint);
          if (runIdRef.current !== myRunId) break;

          play('meow');
          cat.perform('meowing', { ms: 800, next: 'idle' });

          // Slower loop cadence under reduced motion (instant movement + calm pause)
          const turnWait = isReducedMotionPreferred() ? 1800 : 850;
          await waitMs(turnWait);
        }
      } catch (err) {
        if (err !== 'cancelled' && err !== 'unmounted') {
          console.error('Pacing loop error:', err);
        }
      } finally {
        if (runIdRef.current === myRunId && timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      }
    };

    runPaceLoop();

    return () => {
      stopPaceLoop();
    };
  }, [catReady, stopPaceLoop]);

  const handleContinue = () => {
    if (isContinuing) return;
    setIsContinuing(true);
    stopPaceLoop();
    onContinue?.();
  };

  // Ignore taps on the kitten during pacing without pointer-events: none on Kitten
  const blockCatTapCapture = useCallback((e) => {
    if (e.target && typeof e.target.closest === 'function') {
      if (e.target.closest('[data-testid="cat-actor"]')) {
        e.stopPropagation();
        if (e.type === 'keydown' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
        }
      }
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3">
      {/* Non-interactive Home Room with Restless Pacing Kitten */}
      <div
        className="relative z-10 w-full max-w-[260px] mx-auto"
        onClickCapture={blockCatTapCapture}
        onKeyDownCapture={blockCatTapCapture}
      >
        <Room
          objects={LOCAL_ROOM_OBJECTS}
          initialPoint="bedFront"
          initialBehavior="idle"
          catName={catName}
          onObjectTap={() => {}}
          catRef={(c) => {
            catRef.current = c;
            if (c && !catReady) setCatReady(true);
          }}
          className="shadow-md room-cat-steril"
        />
      </div>

      {/* Intro + Restless Explanation Card (Continue works at any time) */}
      <Card className="relative z-20 p-4 bg-white/95 border-2 border-ginger/45 shadow-md space-y-3 text-center">
        <h1 className="text-sm sm:text-base font-extrabold text-cocoa leading-snug">
          {CH5.sterilization.intro}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-cocoa/90 leading-relaxed bg-ginger/15 p-3 rounded-xl border border-ginger/30">
          {CH5.sterilization.restless}
        </p>
        <Button
          variant="primary"
          disabled={isContinuing}
          onClick={handleContinue}
          className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
        >
          {UI.continue}
        </Button>
      </Card>
    </div>
  );
}
