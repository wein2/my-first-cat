import React, { useState } from 'react';
import { CH4, UI } from '../../config/content.js';
import { Modal } from '../../components/ui/Modal.jsx';
import { play } from '../../audio/sfx.js';

const INITIAL_CLUMPS = [
  { id: 1, x: 26, y: 32, label: 'Clump 1' },
  { id: 2, x: 68, y: 36, label: 'Clump 2' },
  { id: 3, x: 38, y: 64, label: 'Clump 3' },
  { id: 4, x: 72, y: 62, label: 'Clump 4' },
];

/**
 * LitterMiniGame - Full-screen enlarged litter tray mini-game.
 * Includes sand texture with 4 scooping clumps followed by 3 sequential post-cleaning steps.
 */
export default function LitterMiniGame({
  isOpen,
  onClose,
  onFirstScoop,
  onMiniGameComplete,
  onShowToast,
}) {
  const [scoopedClumpIds, setScoopedClumpIds] = useState([]);
  const [poppingClumpId, setPoppingClumpId] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);

  const steps = CH4.litter.steps || [];
  const allClumpsScooped = scoopedClumpIds.length === INITIAL_CLUMPS.length;

  const formatOrderHint = (stepText) => {
    if (!stepText) return '';
    const lower = stepText.charAt(0).toLowerCase() + stepText.slice(1);
    return (CH4.orderHint || 'First, {step}.').replace('{step}', lower);
  };

  const handleClumpClick = (clumpId) => {
    if (scoopedClumpIds.includes(clumpId) || poppingClumpId) return;

    play('pop');
    setPoppingClumpId(clumpId);

    // If first scoop, notify parent to set litterTray to 'partial'
    if (scoopedClumpIds.length === 0) {
      onFirstScoop?.();
    }

    setTimeout(() => {
      setScoopedClumpIds((prev) => [...prev, clumpId]);
      setPoppingClumpId(null);
    }, 400);
  };

  const handleStepClick = (index) => {
    const currentStep = steps[index];
    if (completedSteps.includes(currentStep.id)) return;

    if (index > completedSteps.length) {
      const requiredStep = steps[completedSteps.length];
      play('wrong');
      const msg = formatOrderHint(requiredStep.text);
      if (onShowToast) {
        onShowToast(msg);
      }
      return;
    }

    play('pop');
    const nextCompleted = [...completedSteps, currentStep.id];
    setCompletedSteps(nextCompleted);

    if (nextCompleted.length === steps.length) {
      setTimeout(() => {
        onMiniGameComplete?.();
      }, 500);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={CH4.litterModalTitle || 'Litter Tray Cleaning'}
      className="max-w-md"
    >
      <div className="space-y-4 select-none">

        {/* Phase 1: Clump Scooping Tray */}
        {!allClumpsScooped ? (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-bold text-cocoa/80 text-center">
              {CH4.litter.scoopHint} ({scoopedClumpIds.length}/4 scooped)
            </p>

            {/* Enlarged Litter Tray Box */}
            <div className="relative w-full aspect-[4/3] rounded-3xl bg-[#EFE5D5] border-4 border-[#DDA5AF] shadow-inner overflow-hidden p-4">
              {/* Textured sand pattern */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#51453D 1px, transparent 1px)',
                  backgroundSize: '8px 8px',
                }}
              />

              {/* Sand raked depth rings */}
              <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-[#DFCDB8]/70 pointer-events-none" />

              {/* 4 Interactive Clumps */}
              {INITIAL_CLUMPS.map((clump) => {
                const isScooped = scoopedClumpIds.includes(clump.id);
                const isPopping = poppingClumpId === clump.id;

                if (isScooped) return null;

                return (
                  <button
                    key={clump.id}
                    type="button"
                    onClick={() => handleClumpClick(clump.id)}
                    aria-label={clump.label}
                    style={{
                      left: `${clump.x}%`,
                      top: `${clump.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer focus:outline-none transition-transform active:scale-90 hover:scale-110 min-w-[52px] min-h-[52px] flex items-center justify-center ${
                      isPopping ? 'scale-125 -translate-y-6 opacity-80' : ''
                    }`}
                  >
                    {isPopping ? (
                      <span className="text-3xl select-none animate-bounce">🥄</span>
                    ) : (
                      /* Rich clustered organic clump shape */
                      <svg width="44" height="34" viewBox="0 0 44 34" fill="none">
                        <ellipse cx="22" cy="18" rx="18" ry="12" fill="#513723" />
                        <ellipse cx="20" cy="16" rx="15" ry="10" fill="#75543D" />
                        <circle cx="14" cy="14" r="5" fill="#8C654B" />
                        <circle cx="28" cy="16" r="6" fill="#674731" />
                        <circle cx="22" cy="11" r="4.5" fill="#8C654B" />
                        <circle cx="24" cy="20" r="3" fill="#513723" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Phase 2: Post-Scoop 3 Sequential Steps */
          <div className="space-y-3 animate-fade-in">
            <div className="p-2.5 bg-sage/20 border border-sage/40 rounded-xl text-center">
              <span className="text-xs font-bold text-cocoa">
                ✨ All clumps scooped! Now complete the hygiene steps:
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              {steps.map((step, index) => {
                const isDone = completedSteps.includes(step.id);
                const isNext = index === completedSteps.length;

                let buttonStyle = 'bg-white/80 border-cocoa/15 text-cocoa/70';
                if (isDone) {
                  buttonStyle = 'bg-sage/25 border-sage text-cocoa font-bold';
                } else if (isNext) {
                  buttonStyle = 'bg-ginger/20 border-ginger text-cocoa font-extrabold hover:bg-ginger/30 shadow-xs';
                }

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(index)}
                    className={`w-full min-h-[54px] flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition-all duration-150 active:scale-98 text-left ${buttonStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{step.emoji}</span>
                      <span className="text-sm font-bold leading-tight">
                        {step.text}
                      </span>
                    </div>

                    <div className="flex items-center">
                      {isDone ? (
                        <span className="w-7 h-7 rounded-full bg-sage text-white flex items-center justify-center text-sm font-extrabold shadow-xs">
                          ✓
                        </span>
                      ) : (
                        <span className="w-7 h-7 rounded-full border-2 border-cocoa/20 text-cocoa/40 flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
