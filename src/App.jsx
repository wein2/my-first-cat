import React, { useState, useCallback } from 'react';
import { useGame } from './state/GameContext.jsx';
import { UI } from './config/content.js';
import { TopBar } from './components/TopBar.jsx';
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
  // Check for ?dev=1 query parameter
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

  const currentChapterId = state.chapter;
  const isFinished = currentChapterId >= 8 || state.completed;

  const handleOpenReset = useCallback(() => setShowResetConfirm(true), []);
  const handleCloseReset = useCallback(() => setShowResetConfirm(false), []);
  const handleOpenGuide = useCallback(() => setShowGuide(true), []);
  const handleCloseGuide = useCallback(() => setShowGuide(false), []);
  const handleOpenEmergency = useCallback(() => setShowEmergency(true), []);
  const handleCloseEmergency = useCallback(() => setShowEmergency(false), []);

  const handleResetConfirm = useCallback(() => {
    resetGame();
    setShowResetConfirm(false);
  }, [resetGame]);

  return (
    <div className="min-h-dvh flex flex-col bg-cream text-cocoa max-w-md mx-auto shadow-md">
      {/* TopBar */}
      <TopBar
        onRequestReset={handleOpenReset}
        onRequestEmergency={handleOpenEmergency}
        onRequestGuide={handleOpenGuide}
      />

      {/* Main Chapter Content */}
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

      {/* Reusable Reset Confirmation Dialog */}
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
            <Button
              variant="emergency"
              onClick={handleResetConfirm}
              className="w-full sm:flex-1"
            >
              {UI.resetYes}
            </Button>
            <Button
              variant="secondary"
              onClick={handleCloseReset}
              className="w-full sm:flex-1"
            >
              {UI.resetNo}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Global Guide Modal */}
      <GuideModal
        isOpen={showGuide}
        onClose={handleCloseGuide}
      />

      {/* Global Emergency Modal */}
      <EmergencyModal
        isOpen={showEmergency}
        onClose={handleCloseEmergency}
      />
    </div>
  );
}
