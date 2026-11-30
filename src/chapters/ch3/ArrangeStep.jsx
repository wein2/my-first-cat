import React, { useState, useRef, useEffect } from 'react';
import { useGame } from '../../state/GameContext.jsx';
import { CH3, UI } from '../../config/content.js';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { FeedbackToast } from '../../components/ui/FeedbackToast.jsx';
import FloorPlanMap from './FloorPlanMap.jsx';
import ItemTray from './ItemTray.jsx';
import { play } from '../../audio/sfx.js';

export default function ArrangeStep({ onComplete }) {
  const { state, dispatch, actions } = useGame();
  const placements = state.home?.placements || {};

  const [selectedItemId, setSelectedItemId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [toastType, setToastType] = useState('success');
  const [recentlyPlacedZone, setRecentlyPlacedZone] = useState(null);
  const [isAdvancing, setIsAdvancing] = useState(false);

  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
  };

  const unplacedItems = CH3.placeItems.filter((item) => !placements[item.id]);
  const placedCount = CH3.placeItems.length - unplacedItems.length;
  const isAllPlaced = unplacedItems.length === 0;

  const handleSelectTrayItem = (itemId) => {
    if (isAdvancing) return;
    play('pop');
    setSelectedItemId((prev) => (prev === itemId ? null : itemId));
  };

  const handleZoneClick = (zone, existingItem) => {
    if (isAdvancing) return;

    // Tap placed item to return it to tray
    if (!selectedItemId) {
      if (existingItem) {
        dispatch({
          type: actions.PLACE_ITEM,
          payload: { itemId: existingItem.id, zoneId: null },
        });
        play('pop');
        showToast(CH3.tapToReturn, 'success');
      }
      return;
    }

    const currentItem = CH3.placeItems.find((it) => it.id === selectedItemId);
    if (!currentItem) return;

    // 1. Zone already occupied
    if (existingItem) {
      play('wrong');
      showToast(CH3.spotTaken, 'wrong');
      return;
    }

    // 2. Zone has badReason
    if (zone.badReason) {
      play('wrong');
      showToast(zone.badReason, 'wrong');
      return;
    }

    // 3. Zone not in goodZones
    if (!currentItem.goodZones.includes(zone.id)) {
      play('wrong');
      showToast(currentItem.wrong, 'wrong');
      return;
    }

    // 4. Valid placement
    const willCompleteAll = unplacedItems.length === 1;
    dispatch({
      type: actions.PLACE_ITEM,
      payload: { itemId: currentItem.id, zoneId: zone.id },
    });
    play(willCompleteAll ? 'success' : 'pop');
    setRecentlyPlacedZone(zone.id);
    showToast(currentItem.good, 'success');
    setSelectedItemId(null);

    const timer = setTimeout(() => {
      setRecentlyPlacedZone(null);
    }, 400);
    timersRef.current.push(timer);
  };

  const handleContinue = () => {
    if (isAdvancing) return;
    setIsAdvancing(true);
    onComplete?.();
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 space-y-3.5 select-none w-full max-w-md mx-auto">
      <FeedbackToast
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />

      {/* Intro Header */}
      <Card className="p-3 text-center bg-white/90 border-2 border-cocoa/10 shadow-xs">
        <h1 className="text-sm font-extrabold text-cocoa">{CH3.arrangeIntro}</h1>
        <p className="text-[11px] font-semibold text-cocoa/70 mt-0.5">
          {CH3.itemsPlacedCount
            .replace('{placed}', placedCount)
            .replace('{total}', CH3.placeItems.length)}
        </p>
      </Card>

      {/* Floor Plan Map (3x3 grid) */}
      <FloorPlanMap
        placements={placements}
        selectedItemId={selectedItemId}
        recentlyPlacedZone={recentlyPlacedZone}
        disabled={isAdvancing}
        onZoneClick={handleZoneClick}
      />

      {/* Completion Card or Item Tray */}
      {isAllPlaced ? (
        <Card className="p-4 bg-white/95 border-2 border-sage/50 shadow-md space-y-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <h2 className="text-sm font-extrabold text-cocoa">{CH3.arrangeDone}</h2>
          </div>
          <p className="text-xs font-semibold text-cocoa/80 leading-relaxed bg-sage/15 p-2.5 rounded-xl border border-sage/30">
            {CH3.litterRule}
          </p>
          <Button
            variant="primary"
            disabled={isAdvancing}
            onClick={handleContinue}
            className="w-full py-2.5 text-sm font-bold shadow-md"
          >
            {UI.continue}
          </Button>
        </Card>
      ) : (
        <ItemTray
          placements={placements}
          selectedItemId={selectedItemId}
          disabled={isAdvancing}
          onSelectItem={handleSelectTrayItem}
        />
      )}
    </div>
  );
}
