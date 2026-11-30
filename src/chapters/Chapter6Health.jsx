import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { CH6, UI, fill } from '../config/content.js';
import Room from '../room/Room.jsx';
import Kitten from '../cat/Kitten.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ChoiceQuiz } from '../components/ui/ChoiceQuiz.jsx';
import { play } from '../audio/sfx.js';
import LilyPot from './ch6/LilyPot.jsx';
import EmergencyCard from './ch6/EmergencyCard.jsx';

// Grown kitten size carried forward from Chapter 5
const GROWN_KITTEN_SIZE = 159;

/**
 * Chapter6Health - Chapter 6 (Oh No! Something Is Wrong)
 * Steps persisted in state.step (0..4):
 *  0: CH6.intro card
 *  1: Scenario 0 ('appetite')
 *  2: Scenario 1 ('urinary' — uses 'hesitating' + 'alert', NEVER 'annoyed')
 *  3: Scenario 2 ('lily' — chewed LilyPot on floor)
 *  4: EmergencyCard + "Open Emergency help" -> COMPLETE_CHAPTER(6)
 */
export default function Chapter6Health({ onOpenEmergency }) {
  const { state, dispatch, actions } = useGame();
  const step = state.step || 0;
  const catName = state.catName;

  const [scenarioSolved, setScenarioSolved] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const urgentBannerRef = useRef(null);

  useEffect(() => {
    setScenarioSolved(false);
    setIsTransitioning(false);
  }, [step]);

  useEffect(() => {
    if (scenarioSolved && urgentBannerRef.current) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      urgentBannerRef.current.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }, [scenarioSolved]);

  const goToStep = (nextStep) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    dispatch({ type: actions.SET_STEP, payload: nextStep });
  };

  const handleCompleteChapter = () => {
    play('success');
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 6 });
  };

  // Intercept taps/keys on CatActor in capture phase so cat.tap() is never called
  // (no nudge, no hearts, no meow; scenario pose and alert bubble stay; no pointer-events: none on Kitten)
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

  // Step 0: Intro Card (gentle 'unwell' pose, no bubble)
  if (step === 0) {
    return (
      <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none space-y-4">
        <div className="flex-1 flex items-center justify-center">
          <Kitten behavior="unwell" size={GROWN_KITTEN_SIZE} />
        </div>

        <Card className="p-5 bg-white/95 border-2 border-pink/50 shadow-md text-center space-y-4">
          <div className="text-4xl select-none">🩺</div>
          <p className="text-sm sm:text-base font-extrabold text-cocoa leading-relaxed">
            {fill(CH6.intro, catName)}
          </p>
          <Button
            variant="primary"
            disabled={isTransitioning}
            onClick={() => goToStep(1)}
            className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </Card>
      </div>
    );
  }

  // Steps 1-3: Health & Emergency Scenarios
  if (step >= 1 && step <= 3) {
    const scenario = CH6.scenarios[step - 1];
    const initialPoint = scenario.object || 'home';
    const initialBehavior = scenario.catBehavior || 'idle';

    const scenarioObjects = {
      ...state.objects,
      bed: 'vacant',
      hidingBox: 'vacant',
      toy: 'stationary',
      ...(scenario.object && scenario.objectState
        ? { [scenario.object]: scenario.objectState }
        : {}),
    };

    return (
      <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3">
        {/* Scenario Title + Scene Description */}
        <Card className="p-3.5 bg-white/95 border-2 border-pink/40 shadow-xs space-y-1 text-center">
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-base select-none">🩺</span>
            <h1 className="text-sm sm:text-base font-extrabold text-cocoa">
              {scenario.title}
            </h1>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-cocoa/90 leading-snug">
            {fill(scenario.scene, catName)}
          </p>
        </Card>

        {/* Room Scene */}
        <div
          className="relative w-full"
          onClickCapture={blockCatTapCapture}
          onKeyDownCapture={blockCatTapCapture}
        >
          <Room
            key={scenario.id}
            objects={scenarioObjects}
            initialPoint={initialPoint}
            initialBehavior={initialBehavior}
            activeObjectId={scenario.object}
            catName={catName}
            onObjectTap={() => {}}
            catRef={(cat) => {
              if (cat && cat.state.bubble !== scenario.bubble) {
                cat.setBubble(scenario.bubble);
              }
            }}
            className="shadow-md"
          >
            {scenario.id === 'lily' && <LilyPot />}
          </Room>
        </div>

        {/* 3-Choice Quiz */}
        <ChoiceQuiz
          key={scenario.id}
          choices={scenario.choices}
          quizId={scenario.id}
          catName={catName}
          onCorrect={() => setScenarioSolved(true)}
        />

        {/* Urgent Lesson Banner on Correct Answer */}
        {scenarioSolved && (
          <div ref={urgentBannerRef} className="space-y-3 animate-fade-in">
            <div
              role="alert"
              className="p-4 rounded-2xl bg-pink/30 border-2 border-pink shadow-sm text-cocoa flex items-start gap-2.5"
            >
              <span className="text-xl select-none shrink-0">🚨</span>
              <p className="text-xs sm:text-sm font-extrabold leading-relaxed">
                {fill(scenario.lesson, catName)}
              </p>
            </div>

            <Button
              variant="primary"
              disabled={isTransitioning}
              onClick={() => goToStep(step + 1)}
              className="w-full py-3 text-sm sm:text-base font-bold shadow-md"
            >
              {UI.continue}
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Step 4+: Emergency Reference Card -> COMPLETE_CHAPTER(6)
  return (
    <EmergencyCard
      onOpenEmergency={onOpenEmergency}
      onContinue={handleCompleteChapter}
    />
  );
}
