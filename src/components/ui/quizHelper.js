/**
 * Shared helper to record quiz answers in game state.
 * Keeps ChoiceQuiz and YesNoQuiz identical in dispatch shape and payload.
 * The reducer preserves only the first attempt per questionId.
 */
export function recordQuizAttempt(dispatch, actions, questionId, correct) {
  if (!questionId || !dispatch || !actions?.RECORD_QUIZ) return;
  dispatch({
    type: actions.RECORD_QUIZ,
    payload: {
      questionId,
      correct: Boolean(correct),
    },
  });
}
