import React, { useState, useEffect } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { CH5, UI, fill } from '../config/content.js';
import { MEDICAL_MILESTONES, MEDICAL_DISCLAIMER } from '../config/medical.js';
import Kitten from '../cat/Kitten.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { play } from '../audio/sfx.js';
import TimeJump from './ch5/TimeJump.jsx';
import CarrierSvg from './ch5/CarrierSvg.jsx';
import VetClinicScene from './ch5/VetClinicScene.jsx';
import RecoveryScene from './ch5/RecoveryScene.jsx';
import PrepChecklistStep from './ch5/PrepChecklistStep.jsx';
import QuizRoomStep from './ch5/QuizRoomStep.jsx';
import RestingAftercareStep from './ch5/RestingAftercareStep.jsx';
import SterilizationIntroStep from './ch5/SterilizationIntroStep.jsx';

// Consistent +15% growth progression across Chapter 5
const SIZE_BASE = 120;
const SIZE_AFTER_VAX = Math.round(SIZE_BASE * 1.15); // 138
const SIZE_AFTER_STERIL = Math.round(SIZE_AFTER_VAX * 1.15); // 159

export default function Chapter5Grow() {
  const { state, dispatch, actions } = useGame();
  const step = state.step || 0;
  const catName = state.catName;
  const [isFinishing, setIsFinishing] = useState(false);

  useEffect(() => {
    setIsFinishing(false);
  }, [step]);

  const goToStep = (nextStep) => dispatch({ type: actions.SET_STEP, payload: nextStep });

  const handleCompleteChapter = () => {
    if (isFinishing) return;
    setIsFinishing(true);
    play('success');
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 5 });
  };

  if (step === 0) {
    return (
      <TimeJump
        key="timejump-vax"
        storyAgeLabel={MEDICAL_MILESTONES.vaccination.storyAgeLabel}
        calendarMonths={MEDICAL_MILESTONES.vaccination.calendarMonths}
        beforeSize={SIZE_BASE}
        afterSize={SIZE_AFTER_VAX}
        message={fill(CH5.vaccine.timeJump, catName)}
        onContinue={() => goToStep(1)}
      />
    );
  }

  if (step >= 1 && step <= 4) {
    return (
      <PrepChecklistStep
        key="prep-carrier"
        prompt={CH5.vaccine.carrierPrompt}
        steps={CH5.vaccine.carrierSteps}
        completedCount={step - 1}
        onStepAdvance={(nextCount) => goToStep(1 + nextCount)}
        catName={catName}
        requireContinue
        onComplete={() => goToStep(5)}
        renderVisual={(count) => (
          <CarrierSvg
            hasBlanket={count >= 1}
            hasKitten={count >= 2}
            isLatched={count >= 3}
            kittenSize={SIZE_AFTER_VAX}
          />
        )}
      />
    );
  }

  if (step === 5) {
    return <VetClinicScene kittenSize={SIZE_AFTER_VAX} onComplete={() => goToStep(6)} />;
  }

  if (step === 6 || step === 7) {
    return (
      <QuizRoomStep
        question={CH5.vaccine.questions[step - 6]}
        catName={catName}
        mode="vaccine"
        onContinue={() => goToStep(step + 1)}
      />
    );
  }

  if (step === 8) {
    return (
      <TimeJump
        key="timejump-steril"
        storyAgeLabel={MEDICAL_MILESTONES.sterilization.storyAgeLabel}
        calendarMonths={MEDICAL_MILESTONES.sterilization.calendarMonths}
        beforeSize={SIZE_AFTER_VAX}
        afterSize={SIZE_AFTER_STERIL}
        message={fill(CH5.sterilization.timeJump, catName)}
        onContinue={() => goToStep(9)}
      />
    );
  }

  if (step === 9) {
    return <SterilizationIntroStep catName={catName} onContinue={() => goToStep(10)} />;
  }

  if (step === 10) {
    return (
      <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none space-y-3">
        <div className="flex justify-center pt-1">
          <Kitten behavior="idle" size={SIZE_AFTER_STERIL} />
        </div>
        <Card className="p-4 bg-white/95 border-2 border-sage/40 shadow-md space-y-3">
          <p className="text-xs sm:text-sm font-extrabold text-cocoa text-center leading-snug">{CH5.sterilization.intro}</p>
          <ul className="space-y-2">
            {CH5.sterilization.lessons.map((item, idx) => (
              <li key={idx} className="p-2.5 rounded-xl bg-cream/70 border border-cocoa/10 flex items-start gap-2 text-xs font-semibold text-cocoa leading-relaxed">
                <span className="text-sage font-black shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Button variant="primary" onClick={() => goToStep(11)} className="w-full py-3 text-sm sm:text-base font-bold shadow-md">
            {UI.continue}
          </Button>
        </Card>
      </div>
    );
  }

  if (step >= 11 && step <= 15) {
    return (
      <PrepChecklistStep
        key="prep-recovery"
        prompt={CH5.sterilization.recoveryPrompt}
        steps={CH5.sterilization.recoverySteps}
        completedCount={step - 11}
        onStepAdvance={(nextCount) => goToStep(11 + nextCount)}
        catName={catName}
        requireContinue
        onComplete={() => goToStep(16)}
        renderVisual={(count) => (
          <RecoveryScene
            hasQuietRoom={count >= 1}
            hasSoftBed={count >= 2}
            hasNearby={count >= 3}
            hasCone={count >= 4}
            isResting={false}
            kittenSize={SIZE_AFTER_STERIL}
          />
        )}
      />
    );
  }

  if (step === 16) {
    return (
      <RestingAftercareStep
        kittenSize={SIZE_AFTER_STERIL}
        catName={catName}
        onContinue={() => goToStep(17)}
      />
    );
  }

  if (step === 17 || step === 18) {
    return (
      <QuizRoomStep
        question={CH5.sterilization.questions[step - 17]}
        catName={catName}
        mode="sterilization"
        onContinue={() => goToStep(step + 1)}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full select-none space-y-4">
      <div className="flex-1 flex items-center justify-center">
        <Kitten behavior="happy" size={SIZE_AFTER_STERIL} cone />
      </div>
      <Card className="p-5 bg-white/95 border-2 border-sky/50 shadow-md space-y-4 text-center">
        <div className="text-3xl select-none">📋</div>
        <p className="text-xs sm:text-sm font-semibold text-cocoa leading-relaxed bg-sky/15 p-3.5 rounded-2xl border border-sky/30">
          {MEDICAL_DISCLAIMER}
        </p>
        <Button variant="primary" disabled={isFinishing} onClick={handleCompleteChapter} className="w-full py-3 text-sm sm:text-base font-bold shadow-md">
          {UI.continue}
        </Button>
      </Card>
    </div>
  );
}
