# Phase 3 — Chapter 1 (Meet) and Chapter 2 (Shopping)

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §2–3. Text comes from `CH1` and `CH2` in
`src/config/content.js` (use `fill(text, state.catName)`). Reuse `Kitten`, `Particles`,
`Button`, `Card`, `FeedbackToast`. Replace the placeholder components for chapters 1 and 2.

## Chapter 1 — Meet Your Kitten (~30 s). Steps via `state.step`:
- step 0: Shelter scene (simple soft background: wall, a cushion, a "Rescue" sign). Big
  idle kitten that occasionally (every ~5 s) does a short head-turn "look at player".
  `CH1.intro` + `CH1.tapHint`. Tapping the kitten → nudging + meow + hearts + `CH1.afterTap`
  → step 1.
- step 1: Name input (`CH1.namePrompt`, max 16 chars, trimmed; empty → `DEFAULT_CAT_NAME`).
  Button `CH1.adoptButton` (filled with the typed name live).
- On adopt: SET_NAME, happy kitten + heart burst + success sound hook (call
  `play('success')` if `src/audio/sfx.js` exists; otherwise create a stub `sfx.js` with
  `initAudio()` and `play()` that do nothing — real audio is Phase 9). Show
  `CH1.commitment` in a card with a Continue button → COMPLETE_CHAPTER(1).

## Chapter 2 — Shopping (~2 min)
- step 0: Shop screen. 2-column grid of item cards from `CH2.items` in a shuffled-but-stable
  order (seeded, so it doesn't reshuffle on refresh). Each card: big emoji, label. Tapping
  toggles TOGGLE_SHOP_ITEM; selected = sage border, ✓ badge, slight lift. Sticky bottom bar:
  basket count + `UI.checkBasket`.
- On check: compute missing required items and selected distractors.
  - If any problems: bottom sheet listing "Still missing" (label + `why`) and
    "Rethink these" (label + `why`). Button "Fix my basket" closes the sheet. Mistakes are
    teaching moments — friendly tone, no penalties.
  - If perfect: SHOP_PASSED, `CH2.allGood`, confetti/hearts → step 1.
- After a correct selection, tapping a required item card can show its `why` as a small
  tooltip (optional, nice-to-have).
- step 1: Money card (`CH2.money`) — 4 icon rows, kitten sitting beside the card.
  Continue → COMPLETE_CHAPTER(2).

## Done when
- Name persists across refresh and appears in chapter 2 text.
- Selecting milk + leftovers + costume and missing the carrier shows all four explanations.
- You can fix the basket and pass. Refresh mid-shop keeps selections.
- Rapidly tapping the chapter 1 kitten does not break the flow.
- Build passes. Screenshot both chapters at 390px width.
