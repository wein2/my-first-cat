import React, { useState } from 'react';
import { useGame } from './state/GameContext.jsx';
import { CHAPTERS, CH7, UI } from './config/content.js';
import { TopBar } from './components/TopBar.jsx';
import { Button } from './components/ui/Button.jsx';
import { Card } from './components/ui/Card.jsx';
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
  const { state, dispatch, actions, resetGame } = useGame();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  const currentChapterId = state.chapter;
  const isFinished = currentChapterId >= 8 || state.completed;
  const chapterData = CHAPTERS.find((c) => c.id === currentChapterId) || CHAPTERS[0];

  const handleCompleteChapter = () => {
    dispatch({
      type: actions.COMPLETE_CHAPTER,
      payload: currentChapterId,
    });
  };

  const handleResetConfirm = () => {
    resetGame();
    setShowResetConfirm(false);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-cream text-cocoa max-w-md mx-auto shadow-md">
      {/* TopBar */}
      <TopBar
        onRequestReset={() => setShowResetConfirm(true)}
        onRequestEmergency={() => setShowEmergency(true)}
      />

      {/* Main Chapter Content */}
      <main className={`flex-1 flex flex-col transition-opacity duration-300 motion-reduce:transition-none ${
        isFinished || currentChapterId > 6 ? 'justify-center p-4' : ''
      }`}>
        {!isFinished ? (
          currentChapterId === 1 ? (
            <Chapter1Meet />
          ) : currentChapterId === 2 ? (
            <Chapter2Shopping />
          ) : currentChapterId === 3 ? (
            <Chapter3Home />
          ) : currentChapterId === 4 ? (
            <Chapter4Day />
          ) : currentChapterId === 5 ? (
            <Chapter5Grow />
          ) : currentChapterId === 6 ? (
            <Chapter6Health onOpenEmergency={() => setShowEmergency(true)} />
          ) : (
            <div className="space-y-6 text-center">
              {/* Chapter Card */}
              <Card className="py-8 px-6 space-y-4 bg-white/80 border-2 border-cocoa/10 shadow-md">
                <div className="text-6xl animate-pulse motion-reduce:animate-none select-none">
                  {chapterData.emoji}
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-cocoa/60">
                    Chapter {chapterData.id} of 7
                  </span>
                  <h1 className="text-2xl font-extrabold text-cocoa">
                    {chapterData.title}
                  </h1>
                </div>
                <p className="text-sm text-cocoa/80 max-w-xs mx-auto">
                  Placeholder for Chapter {chapterData.id}. Complete this chapter to advance your kitten care journey.
                </p>
              </Card>

              {/* Action */}
              <Button
                variant="primary"
                onClick={handleCompleteChapter}
                className="w-full text-lg py-3.5 shadow-md"
              >
                Complete chapter
              </Button>
            </div>
          )
        ) : (
          /* Finished Screen (Chapter 8) */
          <div className="space-y-6 text-center">
            <Card className="py-8 px-6 space-y-4 bg-white/90 border-2 border-sage/40 shadow-lg">
              <div className="text-6xl select-none">🎓</div>
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 bg-sage/30 text-cocoa text-xs font-extrabold rounded-full">
                  {CH7.completeBadge}
                </span>
                <h1 className="text-2xl font-extrabold text-cocoa">
                  {CH7.graduationTitle}
                </h1>
                <p className="text-sm font-medium text-cocoa/80 leading-relaxed">
                  {CH7.graduation}
                </p>
              </div>
              <p className="text-xs text-cocoa/60 italic pt-2">
                {CH7.notApproval}
              </p>
            </Card>

            <div className="space-y-2">
              <Button
                variant="sage"
                onClick={() => setShowGuide(true)}
                className="w-full"
              >
                {CH7.reviewGuide}
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowResetConfirm(true)}
                className="w-full"
              >
                {CH7.restart}
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Reusable Reset Confirmation Dialog */}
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

      {/* Guide Modal from Finished Screen */}
      <GuideModal
        isOpen={showGuide}
        onClose={() => setShowGuide(false)}
      />

      {/* Global Emergency Modal */}
      <EmergencyModal
        isOpen={showEmergency}
        onClose={() => setShowEmergency(false)}
      />
    </div>
  );
}
