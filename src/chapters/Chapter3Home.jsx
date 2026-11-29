import React from 'react';
import { useGame } from '../state/GameContext.jsx';
import ArrangeStep from './ch3/ArrangeStep.jsx';
import DangersStep from './ch3/DangersStep.jsx';
import ScaredKittenStep from './ch3/ScaredKittenStep.jsx';

export default function Chapter3Home() {
  const { state, dispatch, actions } = useGame();
  const currentStep = state.step || 0;

  const handleStep0Complete = () => {
    dispatch({ type: actions.SET_STEP, payload: 1 });
  };

  const handleStep1Complete = () => {
    dispatch({ type: actions.SET_STEP, payload: 2 });
  };

  const handleStep2Complete = () => {
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 3 });
  };

  return (
    <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full select-none">
      {currentStep === 0 && (
        <ArrangeStep onComplete={handleStep0Complete} />
      )}
      {currentStep === 1 && (
        <DangersStep onComplete={handleStep1Complete} />
      )}
      {currentStep >= 2 && (
        <ScaredKittenStep onComplete={handleStep2Complete} />
      )}
    </div>
  );
}
