import React, { useState, useRef, useEffect, useCallback } from 'react';
import Room from '../../room/Room.jsx';
import { defaultReactions } from '../../room/defaultReactions.js';
import { YesNoQuiz } from '../../components/ui/YesNoQuiz.jsx';

const INITIAL_VAX_OBJECTS = {
  foodBowl: 'empty',
  waterBowl: 'full',
  litterTray: 'clean',
  bed: 'vacant',
  toy: 'stationary',
  hidingBox: 'vacant',
};

const STERIL_OBJECTS = {
  ...INITIAL_VAX_OBJECTS,
  bed: 'occupied',
};

/**
 * QuizRoomStep - Renders a Chapter 5 YesNoQuiz screen below the home Room:
 * - mode='vaccine': interactive Room using LOCAL object state (never dispatches SET_OBJECT)
 *   with contextual object reactions and normal kitten petting; answering works mid-walk.
 * - mode='sterilization': non-interactive Room with kitten sleeping on bed wearing cone.
 */
export default function QuizRoomStep({
  question,
  catName,
  mode = 'vaccine',
  onContinue,
}) {
  const isSterilization = mode === 'sterilization';
  const [localObjects, setLocalObjects] = useState(INITIAL_VAX_OBJECTS);
  const catRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const updateLocalObject = useCallback((id, status) => {
    if (!mountedRef.current) return;
    setLocalObjects((prev) => ({ ...prev, [id]: status }));
  }, []);

  // Block taps/keys on CatActor ONLY in non-interactive sterilization mode
  const blockCatTapCapture = useCallback((e) => {
    if (e.target && typeof e.target.closest === 'function') {
      if (e.target.closest('[data-testid="cat-actor"]')) {
        e.stopPropagation();
        if (e.type === 'keydown' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
        }
      }
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 max-w-md mx-auto w-full select-none space-y-3">
      {/* Home Room (interactive in vaccine mode, non-interactive in sterilization mode) */}
      <div
        className="relative z-10 w-full max-w-[265px] mx-auto"
        onClickCapture={isSterilization ? blockCatTapCapture : undefined}
        onKeyDownCapture={isSterilization ? blockCatTapCapture : undefined}
      >
        {isSterilization ? (
          <Room
            key="sterilization-room"
            objects={STERIL_OBJECTS}
            initialPoint="bed"
            initialBehavior="sleeping"
            catCone
            catRef={catRef}
            catName={catName}
            onObjectTap={() => {}}
            className="shadow-md room-cat-steril"
          />
        ) : (
          <Room
            key="vaccine-room"
            objects={localObjects}
            initialPoint="home"
            initialBehavior="idle"
            catRef={catRef}
            catName={catName}
            onObjectChange={updateLocalObject}
            onArrive={(pointId, objsNow, cat, updateObj) => {
              defaultReactions.onArrive(pointId, objsNow, cat, updateObj || updateLocalObject);
            }}
            onAutoReact={(info, cat, updateObj) => {
              defaultReactions.onAutoReact(info, cat, updateObj || updateLocalObject);
            }}
            onLeavePoint={(pointId, objsNow, updateObj) => {
              defaultReactions.onLeavePoint(pointId, objsNow, updateObj || updateLocalObject);
            }}
            className="shadow-md room-cat-vax"
          />
        )}
      </div>

      {/* Question Card below Room (z-20, never covered by room or cat; usable while moving) */}
      <div className="relative z-20 w-full">
        <YesNoQuiz
          key={question.id}
          question={question}
          catName={catName}
          onContinue={onContinue}
        />
      </div>
    </div>
  );
}
