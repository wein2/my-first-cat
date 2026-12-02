import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CH5, UI } from '../../config/content.js';
import Room from '../../room/Room.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { play, stop, preloadSound } from '../../audio/sfx.js';

const LOCAL_ROOM_OBJECTS = {
  foodBowl: 'empty',
  waterBowl: 'full',
  litterTray: 'clean',
  bed: 'vacant',
  toy: 'stationary',
  hidingBox: 'vacant',
};

// Restless in-heat sequence: walk -> presenting (center rug) -> walk -> meowing -> walk -> rolling (center rug) -> walk -> meowing -> repeat
const PACE_STEPS = [
  { point: 'home', action: 'presenting', ms: 1600, pauseNormal: 1650, pauseReduced: 2400 },
  { point: 'toy', action: 'meowing', ms: 800, pauseNormal: 850, pauseReduced: 1800 },
  { point: 'home', action: 'rolling', ms: 1600, pauseNormal: 1650, pauseReduced: 2400 },
  { point: 'bedFront', action: 'meowing', ms: 800, pauseNormal: 850, pauseReduced: 1800 },
];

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
 * maturing kitten paces and rolls: walk -> meowing -> walk -> rolling (~1600 ms on the
 * open center rug) -> walk -> meowing -> repeat. Uses try/finally + runId cancellation.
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
    stop('calling');
    catRef.current?.cancel?.();
  }, []);

  // Preload cat-calling.mp3 lazily ONLY when this screen mounts
  useEffect(() => {
    preloadSound('calling');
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
      // Start recorded 'calling' vocalization as soon as pacing begins (lazy-decoded in sfx.js)
      play('calling');
      try {
        while (runIdRef.current === myRunId) {
          const cat = catRef.current;
          if (!cat) break;

          const stepInLoop = idx % PACE_STEPS.length;
          const leg = PACE_STEPS[stepInLoop];
          idx += 1;

          await cat.walkTo(leg.point);
          if (runIdRef.current !== myRunId) break;

          // Trigger 'calling' on presenting & meowing (non-overlapping in sfx.js); rolling stays silent
          if (leg.action === 'presenting' || leg.action === 'meowing') {
            play('calling');
          }
          cat.perform(leg.action, { ms: leg.ms, next: 'idle' });

          const turnWait = isReducedMotionPreferred() ? leg.pauseReduced : leg.pauseNormal;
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

  const handleRootPointerDown = useCallback((e) => {
    if (isContinuing) return;
    if (e.target && typeof e.target.closest === 'function' && e.target.closest('button')) return;
    play('calling');
  }, [isContinuing]);

  return (
    <div
      onPointerDown={handleRootPointerDown}
      className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3"
    >
      {/* Non-interactive Home Room with Restless Pacing & Rolling Kitten */}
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
