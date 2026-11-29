# Phase 2 — The room and the cat's brain

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §4 and §6 (read §4 carefully — it is the
most important part of the project). Do not modify chapter files.

## Goal
A cozy room with 7 objects. Tapping an object sends the kitten walking to it, and it reacts
to that object's current state. Robust against rapid tapping.

## Build
1. Room object SVG components in `src/room/objects/`, each taking a `state` prop and
   `onClick`, drawn in the same soft style as the kitten:
   FoodBowl (empty / full / half), WaterBowl (empty / full with ripple animation when a
   `rippling` prop is true), LitterTray (dirty with 3–4 brown clumps / partial / clean),
   CatBed (vacant / occupied), ScratchingPost, Toy (feather wand; stationary / moving),
   HidingBox (vacant / occupied — occupied renders the kitten head peeking OVER the box back
   and UNDER the box front flap; accept `catName` for aria-label).
2. `src/config/room.js`: `ROOM_POINTS` and `ROOM_OBJECTS` per §6. Layout (in a 3:4 room):
   back wall top 45% (window with secured screen, picture frame), floor below.
   Suggested: bed left-back, scratching post right-back, hiding box right-middle, litter tray
   far right-front, food + water bowls left-front, toy center-front, `home` point at center.
   Litter tray must be visually far from the bowls.
3. `src/room/Room.jsx`: fixed-aspect container, wall + floor + rug, renders objects
   (absolute, % positions, z-index by y), then `CatActor`. Props: `objects`, `onObjectTap(id)`,
   `catRef` (exposes the controller), `children` (overlays).
4. `src/cat/useCatController.js` exactly per §4: runId cancellation, walkTo promise,
   perform/setBehavior/setBubble/tap/cancel, facing logic, reactive eat/drink effect,
   rapid-tap annoyance. Read objects through a ref so arrival logic sees the latest state.
5. `src/cat/CatActor.jsx`: outer div absolutely positioned with
   `transition: left Xms linear, top Xms linear` (X from the controller); inner div handles
   facing flip; innermost is `<Kitten behavior=... />`. Thought bubble above head, particles
   spawn here (hearts on happy, zzz while sleeping). Tapping it calls `cat.tap()`.
6. Default contextual reactions when the player taps an object (used by the dev page; chapters
   will override): follow the Contextual behavior table —
   food full → eating 2 s then foodBowl 'half'; food empty → meowing + bubble 'food';
   water full → drinking + ripples; water empty → meowing + bubble 'water';
   litter clean → usingLitter 1.5 s; litter dirty → hesitating + bubble 'litter';
   bed → sleeping; scratching post → scratching 2 s; toy → playing 1.5 s;
   hiding box → hiding (box becomes occupied, cat sprite hidden; tap box again to bring cat out).
7. DevPlayground: add a "Room" tab with the Room and side buttons to toggle every object
   state (e.g. "Fill food", "Empty water", "Dirty litter").

## Do not
Pathfinding, physics, drag-and-drop, requestAnimationFrame loops.

## Done when
- Tap the food bowl when empty → kitten walks (facing correctly), arrives, meows with bubble.
- While it is still next to the bowl, press "Fill food" → it starts eating with no extra tap.
- Same test for water (drinking + ripples).
- Tap 5 different objects in under 2 seconds → kitten ends at the LAST one, no stuck
  'walking' state, no console errors.
- Tap the kitten gently → nudge, hearts, happy, back to idle. Tap it 6× fast → annoyed,
  tail flick, steps away, 'space' bubble.
- Tap the sleeping kitten → stays asleep, zzz bubble.
- Build passes; no console errors. Record a short browser video/GIF of these tests.
