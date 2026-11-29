# Phase 7 — Chapter 5 (Growing Up) and Chapter 6 (Something Is Wrong)

Read first: `AGENTS.md`. Text from `CH5`, `CH6`; ages from `MEDICAL_MILESTONES` and
`MEDICAL_DISCLAIMER` in `src/config/medical.js`. Do not add any medical facts that are not
in these config files. Reuse `ChoiceQuiz`, `Kitten`, `Room`, `Card`, `Particles`.

## Shared pieces
- `components/ui/YesNoQuiz.jsx`: question text + Yes / No buttons (`CH5.yes/no`), shows
  `right` or `wrong` feedback, RECORD_QUIZ(first attempt). If wrong, feedback explains and
  the player taps again to continue (they don't need to "re-answer correctly", the feedback
  already teaches — but they may).
- `components/ui/StepChecklist.jsx`: sequential prep steps (emoji + text) used for carrier
  and recovery setup. Tap in order; ticks animate.
- `TimeJump.jsx`: calendar page-flip animation (~1.2 s) showing the `storyAgeLabel`, kitten
  slightly bigger (size +15%) after the jump.

## Chapter 5 steps
0. TimeJump (vaccination label) + `CH5.vaccine.timeJump`.
1. Carrier prep: `carrierPrompt` + `carrierSteps` (StepChecklist). Show a carrier SVG; the
   kitten appears inside after step 2; latch clicks on step 3.
2. Vet clinic scene (light blue room, exam table, friendly vet silhouette — no real brand).
   Kitten on table. `CH5.vaccine.lessons` as 7 compact swipe-free cards: show 2–3 at a time
   with a "Next" button (keep reading short).
3. Two YesNoQuiz questions (`vaccine.questions`).
4. TimeJump (sterilization label) + `sterilization.timeJump` + `sterilization.intro`.
5. `sterilization.lessons` (5 short bullets in one card).
6. Recovery prep: `recoveryPrompt` + `recoverySteps`. Then kitten sleeping on a low soft bed
   (reuse Kitten sleeping), `resting` text.
7. Two YesNoQuiz questions (`sterilization.questions`).
8. Show `MEDICAL_DISCLAIMER` as a small note card → COMPLETE_CHAPTER(5).

## Chapter 6 steps
0. `CH6.intro` card.
1–3. One scenario each from `CH6.scenarios`: Room scene with the kitten in
   `catBehavior` + `bubble`, relevant object set to `objectState` (for 'lily' show a lily pot
   with a bite mark on the floor). Scenario title + `scene` text. `ChoiceQuiz` with the 3
   choices (quizId = scenario id). Correct choice: urgent styling (pink banner, 🚨) +
   `lesson`. Wrong choices: feedback + retry.
4. Emergency reference card (`CH6.emergencyCard`: 6 urgent items, advice list, `never`,
   `disclaimer`) + button "Open Emergency help" (opens the global EmergencyModal) →
   Continue → COMPLETE_CHAPTER(6).
- Tone: urgent but calm. No scary imagery. The kitten is not shown suffering — a sad face
  and alert bubble are enough.

## Done when
- Both chapters play start to finish; refresh resumes at the right step.
- First-attempt quiz results are stored in `state.quiz` and are not overwritten by retries.
- Every scenario's correct answer clearly communicates urgency.
- Chapter 5 ≈ 2 min, chapter 6 ≈ 2 min for a new player.
- Build passes; screenshots of the vet scene and one scenario.
