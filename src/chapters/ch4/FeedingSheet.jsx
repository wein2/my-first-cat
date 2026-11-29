import React, { useState } from 'react';
import { CH4, UI, fill } from '../../config/content.js';
import { Modal } from '../../components/ui/Modal.jsx';
import { ChoiceQuiz } from '../../components/ui/ChoiceQuiz.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';

/**
 * FeedingSheet - Bottom sheet for Chapter 4 Feeding mission.
 * Features ChoiceQuiz for kitten food selection and portion education card.
 */
export default function FeedingSheet({
  isOpen,
  onClose,
  catName,
  onFeedingPrepared,
}) {
  const [showPortionLesson, setShowPortionLesson] = useState(false);

  const handleQuizCorrect = () => {
    setShowPortionLesson(true);
  };

  const handleContinue = () => {
    onFeedingPrepared?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={CH4.feeding.choiceTitle}
      className="max-w-md"
    >
      <div className="space-y-4 select-none">
        {showPortionLesson ? (
          <Card className="p-4 bg-sage/15 border-2 border-sage/40 shadow-xs space-y-3 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🥣</span>
              <h3 className="text-sm font-extrabold text-cocoa">
                {fill(CH4.feeding.choiceTitle, catName)}
              </h3>
            </div>
            <p className="text-xs font-semibold text-cocoa/90 leading-relaxed bg-white/70 p-3 rounded-xl border border-cocoa/10">
              {CH4.feeding.portionLesson}
            </p>
            <Button
              variant="primary"
              onClick={handleContinue}
              className="w-full py-2.5 text-sm font-bold shadow-md"
            >
              {UI.continue}
            </Button>
          </Card>
        ) : (
          <ChoiceQuiz
            quizId="ch4_food"
            choices={CH4.feeding.choices}
            catName={catName}
            onCorrect={handleQuizCorrect}
          />
        )}
      </div>
    </Modal>
  );
}
