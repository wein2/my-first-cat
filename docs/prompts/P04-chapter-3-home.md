# Phase 4 — Chapter 3 (Home Sweet Home)

Read first: `AGENTS.md`. All text from `CH3` in content.js. Reuse existing components.
Replace only the chapter 3 placeholder (create helpers under `src/chapters/ch3/`).

## Step 0 — Arrange the room (tap-to-place)
- Show a simple floor-plan map: the 9 zones from `CH3.zones` as rounded tiles arranged like
  rooms of a house (kitchen + dining top-left, laundry + bathroom right, living room center,
  bedroom + under-stairs bottom-left, front door + speakers bottom). Each tile: emoji + label,
  shows the placed item emoji when filled.
- Item tray at the bottom with the 7 `CH3.placeItems` (two litter trays are separate items).
- Flow: tap an item (it highlights) → tap a zone.
  - Zone has `badReason` → toast with that reason, item stays in tray.
  - Zone not in item's `goodZones` → toast with item's `wrong`, item stays in tray.
  - Zone already occupied → toast "That spot is taken — try another." Allow tapping a placed
    item on the map to send it back to the tray.
  - Correct → PLACE_ITEM, toast with item's `good`, pop animation.
- When all 7 are placed: card with `CH3.arrangeDone` + `CH3.litterRule` → step 1.

## Step 1 — Spot the dangers
- `CH3.dangerIntro`. Grid of 6 object cards from `CH3.dangerObjects` (or a room illustration
  with tappable hotspots if time allows — cards are fine).
- Tap a dangerous object → FIND_DANGER, card turns pink with ⚠️, show its `feedback`.
- Tap a safe object → gentle sage toast with its `feedback` (no penalty).
- When all 4 dangers found → `CH3.dangerDone` + `CH3.windowsEmphasis` → step 2.

## Step 2 — A frightened kitten
- Room scene (reuse `Room`) with the hiding box `occupied` (kitten peeking, nervous).
- `CH3.scaredIntro` + 3 choice buttons from `CH3.scaredChoices` (use/extract a reusable
  `ChoiceQuiz` component in `components/ui/` — it will be reused in chapters 4–6:
  props `choices`, `onCorrect`, `quizId` optional; wrong answers show feedback and stay
  retryable; RECORD_QUIZ on the first attempt if `quizId` given).
- Tapping the box/kitten during this step shows `CH3.hidingTapMessage` (no reward).
- On correct: show `CH3.scaredLesson`. Then animate emergence: ~1.5 s later the kitten
  peeks out more, then hops out of the box, walks to `home`, idles, small heart. SET_SETTLED.
  Continue → COMPLETE_CHAPTER(3).

## Done when
- Several different valid arrangements are accepted; all bad spots give a reason.
- Both litter trays must end up in separate zones.
- All four dangers must be found to proceed; safe items give friendly feedback.
- Wrong answers to the scared-kitten question explain why and allow retry.
- Refresh at any step resumes at that step (placements/dangers kept).
- Build passes; screenshot each step at 390px width.
