import React, { useState } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { UI } from '../config/content.js';
import { ProgressBar } from './ui/ProgressBar.jsx';
import { Button } from './ui/Button.jsx';
import { Modal } from './ui/Modal.jsx';
import { EmergencyModal } from './EmergencyModal.jsx';
import { GuideModal } from './GuideModal.jsx';

export function TopBar({ onRequestReset, onRequestEmergency }) {
  const { state, dispatch, actions, resetGame } = useGame();
  const [showEmergency, setShowEmergency] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const completedCount = state.completedChapters?.length || 0;

  const handleResetConfirm = () => {
    resetGame();
    setShowResetConfirm(false);
  };

  const openResetDialog = onRequestReset || (() => setShowResetConfirm(true));
  const openEmergencyDialog = onRequestEmergency || (() => setShowEmergency(true));

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-cocoa/10 px-2.5 py-2">
        <div className="flex items-center justify-between gap-1.5">
          {/* Progress Section */}
          <div className="flex-1 min-w-[90px] max-w-[125px]">
            <div className="flex items-center justify-between text-[11px] font-bold text-cocoa/80 mb-0.5">
              <span>Progress</span>
              <span>{completedCount}/7</span>
            </div>
            <ProgressBar current={completedCount} total={7} />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1">
            {/* Sound Toggle */}
            <button
              type="button"
              onClick={() => dispatch({ type: actions.TOGGLE_SOUND })}
              aria-label={state.soundOn ? UI.soundOn : UI.soundOff}
              title={state.soundOn ? UI.soundOn : UI.soundOff}
              className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-xl text-base hover:bg-cocoa/10 active:scale-95 transition-transform text-cocoa"
            >
              {state.soundOn ? '🔊' : '🔇'}
            </button>

            {/* Guide Button */}
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              aria-label={UI.guide}
              title={UI.guide}
              className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] px-2 rounded-xl text-xs font-bold text-cocoa hover:bg-cocoa/10 active:scale-95 transition-transform"
            >
              📖 <span className="ml-0.5">Guide</span>
            </button>

            {/* Emergency Button (Pink, always visible) */}
            <button
              type="button"
              onClick={openEmergencyDialog}
              aria-label={UI.emergency}
              title={UI.emergency}
              className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] px-2 rounded-xl text-xs font-bold bg-pink text-cocoa border border-cocoa/20 shadow-xs hover:brightness-105 active:scale-95 transition-transform"
            >
              🚨 <span className="ml-0.5">Help</span>
            </button>

            {/* Reset Button */}
            <button
              type="button"
              onClick={openResetDialog}
              aria-label={UI.reset}
              title={UI.reset}
              className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-xl text-base text-cocoa hover:bg-cocoa/10 active:scale-95 transition-transform"
            >
              ⟲
            </button>
          </div>
        </div>
      </header>

      {/* Fallback Emergency Modal when not lifted to parent shell */}
      {!onRequestEmergency && (
        <EmergencyModal
          isOpen={showEmergency}
          onClose={() => setShowEmergency(false)}
        />
      )}

      {/* Guide Modal */}
      <GuideModal
        isOpen={showGuide}
        onClose={() => setShowGuide(false)}
      />

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        title={UI.reset}
      >
        <div className="space-y-4">
          <p className="text-cocoa font-medium leading-relaxed">
            {UI.resetConfirm}
          </p>
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <Button
              variant="emergency"
              onClick={handleResetConfirm}
              className="w-full sm:flex-1"
            >
              {UI.resetYes}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setShowResetConfirm(false)}
              className="w-full sm:flex-1"
            >
              {UI.resetNo}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
