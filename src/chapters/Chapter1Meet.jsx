import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { CH1, UI, DEFAULT_CAT_NAME, fill } from '../config/content.js';
import { EVENT } from '../config/event.js';
import logoUrl from '../assets/cat-beach-logo.svg';
import Kitten from '../cat/Kitten.jsx';
import Particles from '../components/ui/Particles.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { DevCredit } from '../components/ui/DevCredit.jsx';
import { FeedbackToast } from '../components/ui/FeedbackToast.jsx';
import { play } from '../audio/sfx.js';

export default function Chapter1Meet() {
  const { state, dispatch, actions } = useGame();
  const currentStep = state.step || 0;

  // Local state
  const [nameInput, setNameInput] = useState(state.catName || '');
  const [kittenBehavior, setKittenBehavior] = useState('idle');
  const [isLookingAtPlayer, setIsLookingAtPlayer] = useState(false);
  const [isTapping, setIsTapping] = useState(false);
  const [isAdopting, setIsAdopting] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [particleBurst, setParticleBurst] = useState(0);

  // Refs for transition safety and cleanup
  const timersRef = useRef([]);
  const isTransitioningRef = useRef(false);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  // Shelter "look at player" animation timer for Step 0
  useEffect(() => {
    if (currentStep !== 0) return;

    const intervalId = setInterval(() => {
      // Pause while tap reaction is active
      if (isTransitioningRef.current || isTapping) return;

      setIsLookingAtPlayer(true);
      const lookTimer = setTimeout(() => {
        setIsLookingAtPlayer(false);
      }, 1400);
      timersRef.current.push(lookTimer);
    }, 5000);

    return () => {
      clearInterval(intervalId);
    };
  }, [currentStep, isTapping]);

  // Handle Kitten tap in Step 0
  const handleKittenTap = () => {
    if (isTransitioningRef.current || isTapping || currentStep !== 0) return;

    isTransitioningRef.current = true;
    setIsTapping(true);
    setIsLookingAtPlayer(false);

    play('meow');
    setKittenBehavior('nudging');
    setParticleBurst((b) => b + 1);
    setToastMessage(CH1.afterTap);

    const happyTimer = setTimeout(() => {
      setKittenBehavior('happy');
    }, 450);
    timersRef.current.push(happyTimer);

    const advanceTimer = setTimeout(() => {
      setIsTapping(false);
      isTransitioningRef.current = false;
      dispatch({ type: actions.SET_STEP, payload: 1 });
    }, 1100);
    timersRef.current.push(advanceTimer);
  };

  // Handle Adopt in Step 1
  const handleAdopt = (e) => {
    e?.preventDefault();
    if (isAdopting) return;

    setIsAdopting(true);
    const finalName = nameInput.trim() || DEFAULT_CAT_NAME;
    dispatch({ type: actions.SET_NAME, payload: finalName });

    play('success');
    setKittenBehavior('happy');
    setParticleBurst((b) => b + 1);

    const stepTimer = setTimeout(() => {
      setIsAdopting(false);
      dispatch({ type: actions.SET_STEP, payload: 2 });
    }, 850);
    timersRef.current.push(stepTimer);
  };

  // Handle Continue in Step 2
  const handleContinue = () => {
    if (isContinuing) return;
    setIsContinuing(true);
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 1 });
  };

  const displayName = nameInput.trim() || DEFAULT_CAT_NAME;
  const adoptLabel = fill(CH1.adoptButton, displayName);

  return (
    <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none">
      {/* Step 0 & 1: Shelter scene */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        {/* Event Logo (Step 0 only when splash is off; moved to splash when showSplash is on) */}
        {currentStep === 0 && EVENT.showLogo && !EVENT.showSplash && (
          <img
            src={logoUrl}
            alt={EVENT.logoAlt}
            className="w-[70%] max-w-[280px] h-auto mx-auto mb-3 block select-none"
          />
        )}

        {/* Top Info Banner */}
        {currentStep === 0 && (
          <Card className="w-full text-center mb-4 py-3 bg-white/85 border-cocoa/15 shadow-sm animate-fade-in">
            <p className="text-sm font-semibold text-cocoa leading-relaxed">{CH1.intro}</p>
            <p className="text-xs font-bold text-ginger mt-1">{CH1.tapHint}</p>
          </Card>
        )}

        {/* Shelter Backdrop & Kitten Scene */}
        <div className="relative w-full aspect-[4/3] max-w-[340px] rounded-3xl bg-gradient-to-b from-cream via-[#f4ebe1] to-[#e8ded0] border-2 border-cocoa/15 flex flex-col items-center justify-end overflow-hidden shadow-inner p-4">
          {/* Wall Rescue Sign */}
          <div className="absolute top-3 left-4 bg-white/90 border border-cocoa/20 px-3 py-1 rounded-xl shadow-xs flex items-center gap-1.5">
            <span className="text-xs">🐾</span>
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-cocoa/80">
              {CH1.rescueSign}
            </span>
          </div>

          {/* Particles */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
            <Particles type="hearts" burst={particleBurst} />
          </div>

          {/* Tappable Kitten + Cushion Area */}
          <button
            type="button"
            disabled={currentStep !== 0 || isTapping}
            onClick={currentStep === 0 ? handleKittenTap : undefined}
            aria-label={`Pet ${displayName}`}
            className={`relative z-10 flex flex-col items-center justify-end min-w-[48px] min-h-[48px] focus:outline-none transition-transform duration-500 ease-in-out ${
              currentStep === 0 && !isTapping ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-default'
            } ${
              isLookingAtPlayer && !isTapping
                ? 'rotate-[-4deg] scale-[1.04]'
                : 'rotate-0 scale-100'
            }`}
          >
            {/* Kitten */}
            <div className="relative z-10">
              <Kitten behavior={kittenBehavior} size={currentStep === 2 ? 180 : 195} />
            </div>

            {/* Cozy Cushion */}
            <div
              className="absolute bottom-0 w-44 h-12 bg-pink/40 border-2 border-pink/60 rounded-[100%] shadow-sm pointer-events-none z-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {currentStep === 0 && <DevCredit className="pt-3" />}

      {/* Step 1: Name Input Card */}
      {currentStep === 1 && (
        <Card className="mt-4 p-5 space-y-4 bg-white/90 border-2 border-cocoa/15 shadow-md animate-fade-in">
          <label htmlFor="cat-name-input" className="block text-center font-bold text-base text-cocoa">
            {CH1.namePrompt}
          </label>
          <form onSubmit={handleAdopt} className="space-y-4">
            <input
              id="cat-name-input"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={16}
              placeholder={CH1.namePlaceholder}
              autoFocus
              className="w-full text-center text-lg font-extrabold py-3 px-4 rounded-2xl border-2 border-cocoa/20 focus:border-ginger focus:ring-2 focus:ring-ginger/20 bg-cream/50 text-cocoa outline-none transition-all"
            />
            <Button
              type="submit"
              variant="primary"
              disabled={isAdopting}
              className="w-full text-base py-3 shadow-md"
            >
              {adoptLabel}
            </Button>
          </form>
        </Card>
      )}

      {/* Step 2: Commitment Card */}
      {currentStep === 2 && (
        <Card className="mt-4 p-5 space-y-4 bg-white/95 border-2 border-sage/40 shadow-md text-center animate-fade-in">
          <div className="text-3xl">💖</div>
          <p className="text-sm font-medium text-cocoa leading-relaxed">
            {fill(CH1.commitment, state.catName || DEFAULT_CAT_NAME)}
          </p>
          <Button
            variant="sage"
            disabled={isContinuing}
            onClick={handleContinue}
            className="w-full text-base py-3 shadow-md"
          >
            {UI.continue}
          </Button>
        </Card>
      )}

      {/* Feedback Toast */}
      <FeedbackToast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
        duration={1800}
      />
    </div>
  );
}
