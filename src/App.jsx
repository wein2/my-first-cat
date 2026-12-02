import React, { useState, useCallback, useEffect } from 'react';
import { useGame } from './state/GameContext.jsx';
import { UI } from './config/content.js';
import { EVENT } from './config/event.js';
import bannerUrl from './assets/cat-beach-banner.svg';
import { initAudio, setSoundEnabled } from './audio/sfx.js';
import { setMusicEnabled, setMusicSilenced } from './audio/music.js';
import { TopBar } from './components/TopBar.jsx';
import { WelcomeSplash } from './components/WelcomeSplash.jsx';
import { Button } from './components/ui/Button.jsx';
import { Modal } from './components/ui/Modal.jsx';
import { GuideModal } from './components/GuideModal.jsx';
import { EmergencyModal } from './components/EmergencyModal.jsx';
import DevPlayground from './dev/DevPlayground.jsx';
import Chapter1Meet from './chapters/Chapter1Meet.jsx';
import Chapter2Shopping from './chapters/Chapter2Shopping.jsx';
import Chapter3Home from './chapters/Chapter3Home.jsx';
import Chapter4Day from './chapters/Chapter4Day.jsx';
import Chapter5Grow from './chapters/Chapter5Grow.jsx';
import Chapter6Health from './chapters/Chapter6Health.jsx';
import Chapter7Ready from './chapters/Chapter7Ready.jsx';

export default function App() {
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isDev = searchParams ? searchParams.get('dev') === '1' : false;

  if (isDev) {
    return <DevPlayground />;
  }

  return <GameShell />;
}

function GameShell() {
  const { state, resetGame } = useGame();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [splashDismissed, setSplashDismissed] = useState(false);

  const currentChapterId = state.chapter;
  const isFinished = currentChapterId >= 8 || state.completed;
  const isNewPlayer =
    !isFinished &&
    currentChapterId === 1 &&
    (state.step || 0) === 0 &&
    (state.completedChapters?.length || 0) === 0;
  const showWelcomeSplash = EVENT.showSplash && isNewPlayer && !splashDismissed;

  // Sync SFX and Music toggles before and after user gestures
  setSoundEnabled(state.soundOn !== false);
  setMusicEnabled(state.musicOn !== false);

  // Fade music to silence during Chapter 6 scenario screens (steps 1-3) and while EmergencyModal is open
  const isCh6Scenario =
    !isFinished && currentChapterId === 6 && (state.step || 0) >= 1 && (state.step || 0) <= 3;
  const shouldSilenceMusic = showEmergency || isCh6Scenario;

  useEffect(() => {
    setMusicSilenced(shouldSilenceMusic);
  }, [shouldSilenceMusic]);

  // One-time capture listener to unlock Web Audio & start lazy music on first user gesture
  useEffect(() => {
    const unlock = (e) => {
      if (e.type === 'keydown' && e.key === 'Tab') return;
      if (initAudio()) {
        window.removeEventListener('pointerdown', unlock, true);
        window.removeEventListener('click', unlock, true);
        window.removeEventListener('keydown', unlock, true);
      }
    };
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('click', unlock, true);
    window.addEventListener('keydown', unlock, true);
    return () => {
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('click', unlock, true);
      window.removeEventListener('keydown', unlock, true);
    };
  }, []);

  const handleOpenReset = useCallback(() => setShowResetConfirm(true), []);
  const handleCloseReset = useCallback(() => setShowResetConfirm(false), []);
  const handleOpenGuide = useCallback(() => setShowGuide(true), []);
  const handleCloseGuide = useCallback(() => setShowGuide(false), []);
  const handleOpenEmergency = useCallback(() => setShowEmergency(true), []);
  const handleCloseEmergency = useCallback(() => setShowEmergency(false), []);
  const handleDismissSplash = useCallback(() => setSplashDismissed(true), []);

  const handleResetConfirm = useCallback(() => {
    resetGame();
    setShowResetConfirm(false);
  }, [resetGame]);

  const modals = (
    <>
      <Modal
        isOpen={showResetConfirm}
        onClose={handleCloseReset}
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
            <Button variant="secondary" onClick={handleCloseReset} className="w-full sm:flex-1">
              {UI.resetNo}
            </Button>
          </div>
        </div>
      </Modal>

      <GuideModal isOpen={showGuide} onClose={handleCloseGuide} />
      <EmergencyModal isOpen={showEmergency} onClose={handleCloseEmergency} />
    </>
  );

  if (showWelcomeSplash) {
    return (
      <>
        <WelcomeSplash
          onStart={handleDismissSplash}
          onRequestReset={handleOpenReset}
          onRequestEmergency={handleOpenEmergency}
          onRequestGuide={handleOpenGuide}
        />
        {modals}
      </>
    );
  }

  return (
    <>
      {EVENT.showSideBanner && (
        <div
          aria-hidden="true"
          data-testid="event-side-banner"
          className="hidden min-[449px]:block fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none select-none"
          style={{
            backgroundImage: `url("${bannerUrl}")`,
            backgroundAttachment: 'fixed',
          }}
        />
      )}

      <div
        data-testid="game-column"
        className={`min-h-dvh flex flex-col bg-cream text-cocoa max-w-md mx-auto ${
          EVENT.showSideBanner
            ? 'relative z-10 shadow-[0_0_32px_rgba(81,69,61,0.22)]'
            : 'shadow-md'
        }`}
      >
        <TopBar
          onRequestReset={handleOpenReset}
          onRequestEmergency={handleOpenEmergency}
          onRequestGuide={handleOpenGuide}
        />

        <main className="flex-1 flex flex-col transition-opacity duration-300 motion-reduce:transition-none">
          {!isFinished && currentChapterId === 1 ? (
            <Chapter1Meet />
          ) : !isFinished && currentChapterId === 2 ? (
            <Chapter2Shopping />
          ) : !isFinished && currentChapterId === 3 ? (
            <Chapter3Home />
          ) : !isFinished && currentChapterId === 4 ? (
            <Chapter4Day />
          ) : !isFinished && currentChapterId === 5 ? (
            <Chapter5Grow />
          ) : !isFinished && currentChapterId === 6 ? (
            <Chapter6Health onOpenEmergency={handleOpenEmergency} />
          ) : (
            <Chapter7Ready
              onOpenGuide={handleOpenGuide}
              onRequestReset={handleOpenReset}
            />
          )}
        </main>

        {modals}
      </div>
    </>
  );
}
