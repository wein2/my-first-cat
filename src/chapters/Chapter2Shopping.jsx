import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { CH2, UI, fill } from '../config/content.js';
import Kitten from '../cat/Kitten.jsx';
import Particles from '../components/ui/Particles.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { FeedbackToast } from '../components/ui/FeedbackToast.jsx';
import { play } from '../audio/sfx.js';

// Deterministic seeded shuffle (LCG) to keep item order consistent across renders and reloads
function getSeededShopItems() {
  const items = [...CH2.items];
  let seed = 42;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
const SHUFFLED_SHOP_ITEMS = getSeededShopItems();

export default function Chapter2Shopping() {
  const { state, dispatch, actions } = useGame();
  const currentStep = state.step || 0;
  const selectedIds = state.shop?.selected || [];

  const [showReviewSheet, setShowReviewSheet] = useState(false);
  const [missingItems, setMissingItems] = useState([]);
  const [distractorItems, setDistractorItems] = useState([]);
  const [isCheckingBasket, setIsCheckingBasket] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [particleBurst, setParticleBurst] = useState(0);
  const timersRef = useRef([]);

  useEffect(() => () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const handleToggleItem = (itemId) => {
    if (isCheckingBasket) return;
    play('pop');
    dispatch({ type: actions.TOGGLE_SHOP_ITEM, payload: itemId });
  };

  const handleCheckBasket = () => {
    if (isCheckingBasket) return;
    const missing = SHUFFLED_SHOP_ITEMS.filter((it) => it.required && !selectedIds.includes(it.id));
    const distractors = SHUFFLED_SHOP_ITEMS.filter((it) => !it.required && selectedIds.includes(it.id));

    if (missing.length > 0 || distractors.length > 0) {
      play('wrong');
      setMissingItems(missing);
      setDistractorItems(distractors);
      setShowReviewSheet(true);
      return;
    }

    setIsCheckingBasket(true);
    dispatch({ type: actions.SHOP_PASSED });
    play('success');
    setParticleBurst((b) => b + 1);
    setToastMessage(fill(CH2.allGood, state.catName));

    const stepTimer = setTimeout(() => {
      setIsCheckingBasket(false);
      dispatch({ type: actions.SET_STEP, payload: 1 });
    }, 1200);
    timersRef.current.push(stepTimer);
  };

  const handleCompleteChapter = () => {
    if (isContinuing) return;
    setIsContinuing(true);
    dispatch({ type: actions.COMPLETE_CHAPTER, payload: 2 });
  };

  return (
    <div className="flex-1 flex flex-col justify-between max-w-md mx-auto w-full select-none">
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-40">
        <Particles type="hearts" burst={particleBurst} />
      </div>

      {currentStep === 0 ? (
        <div className="flex-1 flex flex-col p-4 pb-20 space-y-4">
          <Card className="text-center py-4 px-5 bg-white/90 border-2 border-cocoa/10 shadow-xs">
            <h1 className="text-lg font-extrabold text-cocoa leading-tight">
              {fill(CH2.intro, state.catName)}
            </h1>
            <p className="text-xs font-semibold text-cocoa/70 mt-1">{CH2.hint}</p>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {SHUFFLED_SHOP_ITEMS.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isCheckingBasket}
                  onClick={() => handleToggleItem(item.id)}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col items-center justify-center p-3.5 min-h-[110px] rounded-2xl border-2 transition-all duration-150 text-center ${
                    isSelected
                      ? 'border-sage bg-sage/20 shadow-sm -translate-y-1'
                      : 'border-cocoa/15 bg-white/80 hover:border-cocoa/30 active:scale-95'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-sage text-white text-xs font-black flex items-center justify-center shadow-xs">
                      ✓
                    </span>
                  )}
                  <span className="text-4xl mb-1.5 select-none">{item.emoji}</span>
                  <span className="text-xs font-extrabold text-cocoa leading-snug">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-cream/95 backdrop-blur-md border-t border-cocoa/15 p-3 flex items-center justify-between gap-3 z-30 shadow-lg">
            <div className="flex items-center gap-2 pl-3">
              <span className="text-2xl">🧺</span>
              <span className="text-sm font-extrabold text-cocoa">
                {selectedIds.length} {selectedIds.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <Button
              variant="primary"
              disabled={isCheckingBasket}
              onClick={handleCheckBasket}
              className="py-2.5 px-5 text-sm font-bold shadow-md"
            >
              {UI.checkBasket}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center p-4 space-y-4">
          <div className="flex justify-center -mb-2">
            <Kitten behavior="idle" size={135} />
          </div>
          <Card className="p-5 space-y-4 bg-white/95 border-2 border-cocoa/15 shadow-md animate-fade-in">
            <h2 className="text-lg font-extrabold text-center text-cocoa">{CH2.money.title}</h2>
            <div className="space-y-2.5">
              {CH2.money.points.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-cream/60 border border-cocoa/10">
                  <span className="text-2xl select-none">{pt.emoji}</span>
                  <p className="text-xs font-semibold text-cocoa leading-relaxed pt-0.5">{pt.text}</p>
                </div>
              ))}
            </div>
          </Card>
          <Button
            variant="primary"
            disabled={isContinuing}
            onClick={handleCompleteChapter}
            className="w-full text-base py-3.5 shadow-md"
          >
            {UI.continue}
          </Button>
        </div>
      )}

      <Modal isOpen={showReviewSheet} onClose={() => setShowReviewSheet(false)} title={CH2.basketReviewTitle}>
        <div className="p-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {missingItems.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-pink flex items-center gap-1.5">
                <span>⚠️</span> {CH2.missingTitle}
              </h3>
              {missingItems.map((item) => (
                <div key={item.id} className="p-3 rounded-2xl bg-pink/15 border border-pink/30 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-xs font-bold text-cocoa">{item.label}</span>
                  </div>
                  <p className="text-xs text-cocoa/80 leading-relaxed pl-7">{item.why}</p>
                </div>
              ))}
            </div>
          )}

          {distractorItems.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-ginger flex items-center gap-1.5">
                <span>💡</span> {CH2.wrongTitle}
              </h3>
              {distractorItems.map((item) => (
                <div key={item.id} className="p-3 rounded-2xl bg-ginger/15 border border-ginger/30 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{item.emoji}</span>
                    <span className="text-xs font-bold text-cocoa">{item.label}</span>
                  </div>
                  <p className="text-xs text-cocoa/80 leading-relaxed pl-7">{item.why}</p>
                </div>
              ))}
            </div>
          )}

          <Button variant="primary" onClick={() => setShowReviewSheet(false)} className="w-full py-3 text-sm font-bold shadow-md mt-3">
            {CH2.fixBasket}
          </Button>
        </div>
      </Modal>

      <FeedbackToast message={toastMessage} onClose={() => setToastMessage(null)} duration={2000} />
    </div>
  );
}
