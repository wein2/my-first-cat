import React, { useState } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { UI } from '../config/content.js';
import { ProgressBar } from './ui/ProgressBar.jsx';
import { Button } from './ui/Button.jsx';
import { Modal } from './ui/Modal.jsx';
import { EmergencyModal } from './EmergencyModal.jsx';
import { GuideModal } from './GuideModal.jsx';

function detectEmbedded() {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function getOwnUrl() {
  if (typeof window === 'undefined') return './';
  try {
    return window.location.href;
  } catch {
    return import.meta.env.BASE_URL || './';
  }
}

export function TopBar({ onRequestReset, onRequestEmergency, onRequestGuide }) {
  const { state, dispatch, actions, resetGame } = useGame();
  const [showEmergency, setShowEmergency] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isEmbedded] = useState(detectEmbedded);
  const [fullScreenHref] = useState(getOwnUrl);

  const completedCount = state.completedChapters?.length || 0;
  const soundOn = state.soundOn !== false;
  const musicOn = state.musicOn !== false;

  const handleResetConfirm = () => {
    resetGame();
    setShowResetConfirm(false);
  };

  const openResetDialog = onRequestReset || (() => setShowResetConfirm(true));
  const openEmergencyDialog = onRequestEmergency || (() => setShowEmergency(true));
  const openGuideDialog = onRequestGuide || (() => setShowGuide(true));

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-cocoa/10 px-1.5 py-2">
        <div className="flex items-center justify-between gap-1">
          {/* Progress Section */}
          <div className="flex-1 min-w-[36px] max-w-[100px]">
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-cocoa/80 mb-0.5 leading-none">
              <span className="hidden min-[390px]:inline">{UI.progressLabel}</span>
              <span>{completedCount}/7</span>
            </div>
            <ProgressBar current={completedCount} total={7} />
          </div>

          {/* Action Buttons (5 buttons, each >= 48x48px, single line at 360px & 390px) */}
          <div className="flex items-center gap-0 shrink-0">
            {/* Sound Effects Toggle */}
            <button
              type="button"
              onClick={() => dispatch({ type: actions.TOGGLE_SOUND })}
              aria-label={soundOn ? UI.soundOn : UI.soundOff}
              aria-pressed={soundOn}
              title={soundOn ? UI.soundOn : UI.soundOff}
              className="inline-flex items-center justify-center shrink-0 min-w-[48px] min-h-[48px] rounded-xl text-base hover:bg-cocoa/10 active:scale-95 motion-reduce:transform-none transition-transform text-cocoa"
            >
              {soundOn ? '🔊' : '🔇'}
            </button>

            {/* Background Music Toggle (🎵) */}
            <button
              type="button"
              onClick={() => dispatch({ type: actions.TOGGLE_MUSIC })}
              aria-label={musicOn ? UI.musicOn : UI.musicOff}
              aria-pressed={musicOn}
              title={musicOn ? UI.musicOn : UI.musicOff}
              className={`relative inline-flex items-center justify-center shrink-0 min-w-[48px] min-h-[48px] rounded-xl text-base hover:bg-cocoa/10 active:scale-95 motion-reduce:transform-none transition-transform text-cocoa ${
                musicOn ? '' : 'opacity-50'
              }`}
            >
              <span aria-hidden="true">🎵</span>
              {!musicOn && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute w-5 h-0.5 bg-cocoa rotate-[-40deg] rounded-full"
                />
              )}
            </button>

            {/* Guide Button (📖 icon with aria-label on mobile; text shown from 440px+) */}
            <button
              type="button"
              onClick={openGuideDialog}
              aria-label={UI.guide}
              title={UI.guide}
              className="inline-flex items-center justify-center shrink-0 whitespace-nowrap min-w-[48px] min-h-[48px] px-1.5 rounded-xl text-xs font-bold text-cocoa hover:bg-cocoa/10 active:scale-95 motion-reduce:transform-none transition-transform"
            >
              📖<span className="hidden min-[440px]:inline ml-1">{UI.guideShort}</span>
            </button>

            {/* Emergency Button (Pink, always visible, reads "🚨 Emergency") */}
            <button
              type="button"
              onClick={openEmergencyDialog}
              aria-label={UI.emergency}
              title={UI.emergency}
              className="inline-flex items-center justify-center shrink-0 whitespace-nowrap min-w-[48px] min-h-[48px] px-2 rounded-xl text-[11px] sm:text-xs font-bold bg-pink text-cocoa border border-cocoa/20 shadow-xs hover:brightness-105 active:scale-95 motion-reduce:transform-none transition-transform"
            >
              🚨 <span className="ml-0.5">{UI.emergencyShort}</span>
            </button>

            {/* Reset Button (⟲ icon with aria-label) */}
            <button
              type="button"
              onClick={openResetDialog}
              aria-label={UI.reset}
              title={UI.reset}
              className="inline-flex items-center justify-center shrink-0 min-w-[48px] min-h-[48px] rounded-xl text-base text-cocoa hover:bg-cocoa/10 active:scale-95 motion-reduce:transform-none transition-transform"
            >
              ⟲
            </button>
          </div>
        </div>
      </header>

      {isEmbedded && (
        <div
          data-testid="embed-fullscreen-bar"
          className="bg-cream/95 border-b border-cocoa/10 px-2.5 py-0.5 flex items-center justify-end"
        >
          <a
            href={fullScreenHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[32px] px-2.5 py-1 rounded-xl text-xs font-bold text-cocoa/85 hover:text-cocoa hover:bg-cocoa/10 active:scale-95 motion-reduce:transform-none transition"
          >
            {UI.openFullScreen}
          </a>
        </div>
      )}

      {!onRequestEmergency && (
        <EmergencyModal
          isOpen={showEmergency}
          onClose={() => setShowEmergency(false)}
        />
      )}

      {!onRequestGuide && (
        <GuideModal
          isOpen={showGuide}
          onClose={() => setShowGuide(false)}
        />
      )}

      {!onRequestReset && (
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
              <Button variant="emergency" onClick={handleResetConfirm} className="w-full sm:flex-1">
                {UI.resetYes}
              </Button>
              <Button variant="secondary" onClick={() => setShowResetConfirm(false)} className="w-full sm:flex-1">
                {UI.resetNo}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
