import React, { useState, useEffect, useRef } from 'react';
import { UI } from '../../config/content.js';
import Kitten from '../../cat/Kitten.jsx';
import Particles from '../../components/ui/Particles.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { play } from '../../audio/sfx.js';

/**
 * TimeJump - ~1.2 s calendar page-flip animation showing storyAgeLabel.
 * Kitten starts at beforeSize and grows +15% (afterSize = Math.round(beforeSize * 1.15))
 * after the flip settles.
 */
export default function TimeJump({
  storyAgeLabel,
  calendarMonths,
  beforeSize = 120,
  afterSize,
  message,
  subtext,
  onContinue,
}) {
  const targetSize = afterSize || Math.round(beforeSize * 1.15);
  const [hasGrown, setHasGrown] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const [starsBurst, setStarsBurst] = useState(0);
  const timersRef = useRef([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setHasGrown(true);
      setIsReady(true);
      return undefined;
    }

    play('pop');

    const growTimer = setTimeout(() => {
      setHasGrown(true);
      setStarsBurst((b) => b + 1);
      play('success');
    }, 650);

    const readyTimer = setTimeout(() => {
      setIsReady(true);
    }, 1200);

    timersRef.current.push(growTimer, readyTimer);

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const handleContinue = () => {
    if (!isReady || isContinuing) return;
    setIsContinuing(true);
    onContinue?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none space-y-4">
      {/* Calendar Card */}
      <div className="flex flex-col items-center pt-1">
        <div className="w-56 rounded-2xl border-2 border-cocoa/25 bg-white shadow-md overflow-hidden">
          {/* Spiral Binding Header */}
          <div className="bg-pink px-4 py-2 border-b-2 border-cocoa/20 flex items-center justify-around">
            <span className="w-2.5 h-2.5 rounded-full bg-cream border border-cocoa/40" />
            <span className="text-xs font-black uppercase tracking-widest text-cocoa">
              📅 {calendarMonths}m
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-cream border border-cocoa/40" />
          </div>

          {/* Flipping Sheet */}
          <div className="calendar-flip-sheet px-4 py-4 text-center bg-cream/40">
            <p className="text-base font-extrabold text-cocoa leading-snug">
              {storyAgeLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Kitten Growth Stage */}
      <div className="relative flex-1 min-h-[210px] flex items-center justify-center">
        <Particles type="stars" burst={starsBurst > 0 ? 6 : 0} behavior="happy" />
        <div className="relative flex flex-col items-center justify-end">
          <div className="transition-all duration-500 motion-reduce:transition-none flex items-center justify-center">
            <Kitten
              behavior={hasGrown ? 'happy' : 'idle'}
              size={hasGrown ? targetSize : beforeSize}
            />
          </div>
          <div
            className="w-40 h-7 -mt-3 rounded-[100%] bg-sage/25 border border-sage/40 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Story Message Card */}
      <Card className="p-4 sm:p-5 bg-white/95 border-2 border-cocoa/15 shadow-md text-center space-y-2.5">
        <h1 className="text-base sm:text-lg font-extrabold text-cocoa leading-snug">
          {message}
        </h1>
        {subtext && (
          <p className="text-xs sm:text-sm font-semibold text-cocoa/85 leading-relaxed">
            {subtext}
          </p>
        )}
        <div className="pt-1">
          <Button
            variant="primary"
            disabled={!isReady || isContinuing}
            onClick={handleContinue}
            className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </div>
      </Card>
    </div>
  );
}
