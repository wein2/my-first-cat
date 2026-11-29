# Phase 5 — Chapter 4, part 1: Feeding, Water, Litter

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §4. Text from `CH4`. This is the core of the
game — it must use the real `Room` + `useCatController` from Phase 2, not fake animations.
Put mission code in `src/chapters/ch4/`.

## Chapter 4 shell (`Chapter4Day.jsx`)
- Top: `CH4.intro` (first visit only) and a mission strip of 5 chips from `CH4.missions`
  (✓ when `state.daily[id]` is true; current one highlighted).
- Middle: `Room` with objects from `state.objects`.
- Bottom: one short instruction line for the current mission.
- Current mission = first incomplete in order feeding → water → litter → play → rest.
  Missions are sequential (one clear objective per screen).
- On entering a mission, run its scripted intro ONCE: the cat walks to the relevant object
  and shows the cue. Do not start the script while a mini-game overlay is open.
- Mission complete: COMPLETE_TASK(id), success sound + stars, 1 s pause, next mission.
- On chapter entry/refresh: set objects to the right state for the current mission
  (food empty for feeding, water empty for water, litter dirty for litter) and put the
  cat at `home` idle.

## Mission: Feeding
1. Script: cat walks to food bowl → looks at it → sits → meows with 'food' bubble.
2. Instruction `CH4.feeding.prompt`. Tapping the bowl opens a bottom sheet
   `CH4.feeding.choiceTitle` with the 3 `choices` (reuse `ChoiceQuiz`, quizId 'ch4_food').
3. Correct → show `portionLesson` (one card, Continue) → SET_OBJECT foodBowl 'full'.
   Because the cat is beside the bowl, the controller's reactive rule makes it eat
   automatically. After ~2.5 s of eating: foodBowl 'half', then 'empty' → happy + hearts.
4. Complete. Afterwards, tapping the empty bowl shows `alreadyFed` (no re-feeding).

## Mission: Water
1. Script: cat walks to water bowl, looks, meows, 'water' bubble.
2. Tap bowl → sheet with the 3 `steps` in order (empty → wash → refill). Each step is a
   big button; tapping the right one ticks it with a tiny animation (water pours, bubbles,
   etc. — simple is fine); tapping out of order shows "First, …" hint.
3. After refill: SET_OBJECT waterBowl 'full' → cat drinks automatically, ripples animate.
4. Show `lesson` → complete.

## Mission: Litter
1. Script: cat walks to tray, sniffs (perform 'hesitating'), steps back, 'litter' bubble.
2. Tap tray → full-screen enlarged tray mini-game: sand texture with 4 clumps at fixed
   random-looking positions. Tap clumps to scoop (each pops into a scoop icon with a
   little arc animation). Tray becomes 'partial' after the first scoop.
3. Then the 3 `steps` (top up → dispose → wash hands) as sequential buttons.
4. Close mini-game → litterTray 'clean' → cat approaches, briefly 'usingLitter',
   then happy + hearts.
5. Show `lessons` as a compact 4-bullet card (urgent bullet highlighted in pink) → complete.

## Done when
- Each mission starts with the cat walking to the right object and showing the cue.
- Wrong food choice teaches and allows retry; the bowl fills only on the right choice.
- Cat eats/drinks automatically when the bowl fills while it is beside it.
- Spam-tapping objects and the kitten during scripts does not break the flow or the state.
- Refreshing mid-chapter resumes at the current mission with sensible object states.
- Build passes; record a short GIF of all three missions.
