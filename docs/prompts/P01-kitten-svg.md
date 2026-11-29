# Phase 1 — The kitten (SVG + animations)

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §5. Do not modify state or chapter files.

## Goal
One adorable, consistent kitten drawn as layered inline SVG that can show all 14 behaviors.
This is the star of the game — spend effort on charm here.

## Build
1. `src/cat/Kitten.jsx` per ARCHITECTURE §5. Props: `behavior` (default 'idle'), `size`
   (px, default 160), `className`. Chibi proportions: big round head (~55% of height),
   small round body, big shiny eyes with a white highlight, tiny pink nose, little "w" mouth,
   rosy cheeks, triangle ears with pink insides, a few soft tabby stripes on the head,
   fluffy tail. Soft drop shadow ellipse under the cat.
2. Expressions derived from `behavior` (eyes, mouth) as described in §5. Blink: eyes close
   for 120 ms every ~4 s while idle (CSS animation on the eye group, not JS timers).
3. CSS keyframes in `index.css`, applied via `kitten--{behavior}` class:
   - idle: slow breathing scale on body (3 s), tail sway (2.5 s), blinking
   - walking: bounce (0.35 s), alternating paw nudge
   - nudging: head tilts and moves forward then back (0.5 s, once)
   - happy: gentle bounce, closed happy eyes
   - meowing: mouth open, head lifts slightly
   - eating / drinking: head lowered, repeated small dip (0.6 s)
   - sleeping: separate curled pose (body oval, head resting, tail wrapped), slow breathing
   - playing: crouch → jump → pounce loop (0.9 s)
   - scratching: stretch up, front paws alternate up/down
   - usingLitter: sits low, still
   - hesitating: leans back slightly, ears tilted back
   - hiding: eyes wide, ears low (box overlay comes in Phase 2)
   - annoyed: quick tail flick (0.3 s ×3), narrowed eyes, ears back
   Rotate/transform SVG groups with `transform-box: fill-box; transform-origin: ...` so they
   pivot correctly.
4. `@media (prefers-reduced-motion: reduce)`: disable all kitten keyframes (keep the poses).
5. `src/components/ui/Particles.jsx`: `<Particles type="hearts|stars|zzz" burst={n} />` —
   floating emoji/SVG that rise and fade (1.2 s) then unmount. No-op when reduced motion.
6. `src/cat/ThoughtBubble.jsx`: small rounded cloud with one icon from `CH4.bubbles`.
7. `DevPlayground.jsx` (`?dev=1`): kitten in the middle, one button per behavior, a
   "Particles" button for each type, a bubble picker, and a "flip" toggle (scaleX(-1) wrapper).

## Do not
Use image files, external SVG libraries or canvas.

## Done when
- `?dev=1` shows every behavior with a visibly different pose/expression.
- Flipping works without distorting animations.
- Sleeping looks curled up, not just closed eyes.
- With reduced motion enabled in the OS/devtools, animations stop but poses remain.
- Build passes. Take a screenshot of idle, happy, sleeping and annoyed and show me.
