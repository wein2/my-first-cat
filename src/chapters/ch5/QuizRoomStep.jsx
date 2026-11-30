import React, { useCallback } from 'react';
import Room from '../../room/Room.jsx';
import { YesNoQuiz } from '../../components/ui/YesNoQuiz.jsx';

/**
 * QuizRoomStep - Renders a Chapter 5 YesNoQuiz screen with the non-interactive
 * post-Chapter 4 home Room above and the readable question card below.
 * - mode='vaccine': kitten idle at 'home' at grown size (+15%).
 * - mode='sterilization': kitten sleeping on 'bed' cushion at grown size (+15% twice).
 */
export default function QuizRoomStep({
  question,
  catName,
  mode = 'vaccine',
  onContinue,
}) {
  const isSterilization = mode === 'sterilization';

  const postCh4Objects = {
    foodBowl: 'empty',
    waterBowl: 'full',
    litterTray: 'clean',
    bed: isSterilization ? 'occupied' : 'vacant',
    toy: 'stationary',
    hidingBox: 'vacant',
  };

  // Block taps/keys on CatActor in capture phase so the room is strictly non-interactive
  // without putting pointer-events: none on Kitten.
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
      {/* Non-interactive Home Room (sized cleanly so both Room + Quiz fit at 390x844) */}
      <div
        className="relative w-full max-w-[265px] mx-auto"
        onClickCapture={blockCatTapCapture}
        onKeyDownCapture={blockCatTapCapture}
      >
        <Room
          key={mode}
          objects={postCh4Objects}
          initialPoint={isSterilization ? 'bed' : 'home'}
          initialBehavior={isSterilization ? 'sleeping' : 'idle'}
          catCone={isSterilization}
          catName={catName}
          onObjectTap={() => {}}
          className={`shadow-md ${isSterilization ? 'room-cat-steril' : 'room-cat-vax'}`}
        />
      </div>

      {/* Question Card below Room (no overlap with room or text) */}
      <YesNoQuiz
        key={question.id}
        question={question}
        catName={catName}
        onContinue={onContinue}
      />
    </div>
  );
}
