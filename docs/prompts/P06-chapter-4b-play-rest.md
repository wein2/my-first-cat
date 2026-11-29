# Phase 6 — Chapter 4, part 2: Play, Rest & Bonding, Celebration

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §4, and the existing `src/chapters/ch4/`
code from Phase 5 (extend it; don't rewrite it). Text from `CH4.play` and `CH4.rest`.

## Mission: Play
1. Script: cat walks toward the toy, playful expression, 'toy' bubble.
2. Instruction `play.prompt` + counter `play.progress` (n/3).
3. Tapping the toy moves it to one of ~5 predefined floor spots (never the cat's current
   spot), sets toy 'moving' briefly. Cat reacts in sequence: watch (idle, faces toy 300 ms)
   → crouch (playing) → walkTo near the toy (fast) → pounce → catch: stars burst, count +1.
   Ignore toy taps while a pounce is in progress.
4. After 3 catches: show `play.lessons` card. Optional: highlight the scratching post with
   `scratchOptional`; tapping it → cat walks there, scratches 2 s, `scratchLesson` toast.
   A "Continue" button completes the mission whether or not the bonus was done.

## Mission: Rest & bonding
1. Script: cat walks slowly toward the bed, yawns (meowing pose, no sound), 'zzz' bubble.
2. `rest.prompt` + the 2 `prepSteps` as buttons (blanket appears on bed; TV/room dims slightly).
3. Then the cat walks to the bed → bed 'occupied' → setBehavior 'sleeping' with Zzz particles.
   Show `sleepFact` toast.
4. While sleeping, tapping the cat shows `sleepingTap` and it stays asleep (controller rule).
   A "Time passes…" button (or auto after ~4 s) wakes it: bed 'vacant', cat steps out, idle.
   Show `wakeUp` + `petHint`.
5. Petting: gentle taps (≥ 600 ms apart) → nudge, purr sound hook, hearts. 3 gentle pets
   complete the bond. Rapid taps trigger the controller's annoyed reaction and show
   `rest.annoyed`; gentle-pet counter does NOT increase from rapid taps.
6. After 3 gentle pets: `bondDone` → complete mission.

## Celebration
When all 5 daily tasks are true: celebratory overlay — kitten happy bouncing, hearts +
stars, `CH4.allDone`, all 5 chips ✓. Continue → COMPLETE_CHAPTER(4).

## Done when
- Three catches are possible in under ~30 seconds; rapid toy taps don't break it.
- The sleeping cat cannot be woken by tapping.
- Rapid tapping during petting shows the boundaries message and never counts as a pet.
- Whole chapter 4 takes roughly 3 minutes for a new player.
- Refresh mid-mission resumes cleanly. Build passes; record a GIF.
