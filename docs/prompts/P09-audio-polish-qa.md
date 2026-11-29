# Phase 9 — Audio, accessibility, polish and full QA

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §7.

## Audio
- Replace the stub `src/audio/sfx.js` with the Web Audio implementation from §7
  (meow, meowHungry, purr, eat, drink, scratch, success, wrong, pop).
- `initAudio()` on the first pointerdown anywhere (one-time listener in App).
- Wire sounds: kitten tap → meow; hunger/thirst cue → meowHungry; eating → eat (short loop
  while eating, stops after); drinking → drink; scratching → scratch; gentle pet → purr;
  mission/chapter complete → success; wrong answer → soft 'wrong' (gentle, not a buzzer);
  item select → pop.
- Respect `state.soundOn`; throttle per §7; stop loops on unmount.

## Accessibility & motion
- All tappable elements are `<button>` with aria-labels (kitten: "Pet {name}").
- Visible focus rings. Text contrast cocoa on cream.
- `prefers-reduced-motion`: no bounces/particles/page transitions; cat movement transitions
  become instant (duration 0) but behavior logic still runs.

## Visual polish (only if time remains — never at the cost of working gameplay)
- Consistent spacing, soft shadows, chapter title cards with emoji on chapter start (1 s).
- Subtle background decorations per scene (shelter, shop, home, clinic, graduation).

## Full QA — do this in the browser at 390×844, then at desktop size
Play the whole game as a new player (clear localStorage first) and time it. Then check:
1. Adopt + name a kitten; name appears everywhere afterward.
2. Tapping the kitten always gives a visible reaction.
3. Kitten walks smoothly between objects; reacts differently to full vs empty bowls.
4. Filling a bowl while the kitten is beside it triggers eating/drinking.
5. Kitten eats, drinks, sleeps, plays and scratches.
6. Litter mini-game works.
7. All 7 chapters playable; wrong answers explain and allow retry.
8. Medical scenarios feel urgent.
9. Refresh in the middle of every chapter → resumes correctly.
10. Corrupt the save → game starts fresh, no crash.
11. Guide and Emergency accessible from every screen.
12. Muted game is fully playable; no console errors anywhere.
13. Spam-tap test in chapter 4 (objects + kitten) → no stuck states.
14. Total playtime for a first-time player ≤ 15 minutes.
15. `npm run build` passes; `npm run preview` works.

Fix every failure you find. Then write `docs/QA_REPORT.md` with: pass/fail per item,
measured playtime, known limitations, and anything that needs vet/shelter review.
