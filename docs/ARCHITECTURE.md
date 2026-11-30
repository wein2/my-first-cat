# Architecture contract

Every phase must follow this file. If something here is impossible, stop and explain
why instead of silently changing the design.

## 1. Folder layout

```
src/
  main.jsx
  App.jsx                    # Shell: TopBar + current chapter + overlays
  index.css                  # Tailwind + keyframes (cat animations, particles)
  config/
    content.js               # ALL copy (pre-written — do not rewrite)
    contacts.js              # Shelter / vet contacts (pre-written)
    medical.js               # Milestone ages + disclaimers (pre-written)
    room.js                  # Room object positions & interaction points (Phase 2)
  state/
    GameContext.jsx          # Provider, reducer, useGame() hook
    reducer.js               # Pure reducer + action types
    storage.js               # load/save/reset with version + corruption handling
  cat/
    Kitten.jsx               # Layered SVG kitten (pure visual: behavior, facing, mood props)
    useCatController.js      # Behavior state machine + movement (see §4)
    CatActor.jsx             # Position wrapper + Kitten + bubble + particles
    ThoughtBubble.jsx
  room/
    Room.jsx                 # Room background + objects + CatActor
    objects/                 # FoodBowl.jsx, WaterBowl.jsx, LitterTray.jsx, CatBed.jsx,
                             # ScratchingPost.jsx, Toy.jsx, HidingBox.jsx (SVG, state prop)
  chapters/
    Chapter1Meet.jsx … Chapter7Ready.jsx
    ch4/                     # Mission components for chapter 4
  components/
    ui/                      # Button, Card, Modal, ProgressBar, ChoiceQuiz, FeedbackToast,
                             # Particles (hearts/stars/zzz)
    TopBar.jsx               # Progress, sound toggle, Guide, Emergency, Reset
    EmergencyModal.jsx
    GuideModal.jsx
  audio/
    sfx.js                   # Web Audio synthesized sounds
  dev/
    DevPlayground.jsx        # Only rendered when URL has ?dev=1
```

## 2. Game state (persisted)

```js
// state/reducer.js — initialState
{
  version: 1,
  catName: '',
  chapter: 1,              // 1–7, or 8 = finished screen
  step: 0,                 // sub-step inside the current chapter (each chapter defines its steps)
  completedChapters: [],   // e.g. [1, 2]
  shop: { selected: [], passed: false },
  home: { placements: {}, dangersFound: [], settled: false }, // placements: { itemId: zoneId }
  daily: { feeding: false, water: false, litter: false, play: false, rest: false },
  objects: {
    foodBowl: 'empty',     // 'empty' | 'full' | 'half'
    waterBowl: 'empty',    // 'empty' | 'full'
    litterTray: 'dirty',   // 'dirty' | 'partial' | 'clean'
    bed: 'vacant',         // 'vacant' | 'occupied'
    toy: 'stationary',     // 'stationary' | 'moving'
    hidingBox: 'vacant',   // 'vacant' | 'occupied'
  },
  quiz: {},                // { [questionId]: { firstTryCorrect: boolean } }
  checklist: [],           // ids of ticked commitments
  completed: false,
  soundOn: true,
  musicOn: true,
}
```

Rules:
- The cat's live behavior and position are NOT persisted. On load, the cat starts `idle`
  at the room's `home` point. (Deliberate deviation from the brief, which also says not to
  persist in-flight movement — this is the simplest way to satisfy both.)
- `storage.js`: key `myFirstCat.save`. On load: JSON.parse in try/catch; if parse fails,
  `version` mismatches, or `chapter` is not 1–8 → discard and use initialState.
  Merge loaded data over initialState so missing fields get defaults.
- Save on every state change (debounced 300 ms is fine).
- Reset: confirm dialog → clear key → initialState → chapter 1.

### Reducer actions (minimum)
`SET_NAME, GO_TO_CHAPTER, NEXT_STEP, SET_STEP, COMPLETE_CHAPTER, TOGGLE_SHOP_ITEM,
SHOP_PASSED, PLACE_ITEM, FIND_DANGER, SET_SETTLED, SET_OBJECT, COMPLETE_TASK,
RECORD_QUIZ (only records the FIRST attempt per id), TOGGLE_CHECKLIST, FINISH_GAME,
TOGGLE_SOUND, TOGGLE_MUSIC, RESET`

`COMPLETE_CHAPTER(n)` adds n to completedChapters, sets `chapter = n + 1`, `step = 0`.

## 3. Navigation
- No router library. `App.jsx` renders the chapter component for `state.chapter`.
- Each chapter owns its internal steps via `state.step` so refresh resumes mid-chapter.
- TopBar progress = completedChapters.length / 7.
- Guide and Emergency open as full-screen modals from any screen, including chapter 1.
- Chapter transition: 300 ms fade/slide (instant with reduced motion).

## 4. Cat controller (`useCatController`)

The kitten's brain. One instance per room scene.

```js
const cat = useCatController({
  points,          // from config/room.js: { [pointId]: { x, y, facing } } (x,y in % of room)
  getObjects,      // () => latest objects state (read via ref, never stale)
  onArrive,        // optional (pointId, objectsNow) => void
});

cat.state   // { behavior, x, y, facing: 'left'|'right', bubble: null|'food'|'water'|'litter'|'toy'|'hearts'|'zzz'|'alert'|'space', at: pointId|null }
cat.walkTo(pointId)            // returns a Promise that resolves on arrival, or rejects with 'cancelled'
cat.perform(behavior, { ms, next = 'idle', bubble })  // temporary behavior, then `next`
cat.setBehavior(behavior)      // persistent behavior until changed (e.g. 'sleeping', 'hiding')
cat.setBubble(icon | null)
cat.tap()                      // player taps the kitten (see rules below)
cat.cancel()                   // cancel movement + all pending timers
```

Behaviors (exactly one active): `idle, walking, nudging, happy, meowing, eating, drinking,
sleeping, playing, scratching, usingLitter, hesitating, hiding, annoyed, yawning, unwell,
rolling, presenting`.

Implementation rules:
- Keep a `runId` counter in a ref. Every walkTo/perform increments it; any timer or
  arrival callback whose runId is stale does nothing. This is how obsolete callbacks die.
- Movement: set `{ behavior: 'walking', x, y, facing }`; the wrapper animates `left/top`
  with a CSS transition. Duration = clamp(distance × 25 ms, 400, 1600). Resolve after that
  duration with setTimeout (do not rely on transitionend).
- Facing: `x_target < x_current` → 'left', else 'right'. Then on arrival use the point's `facing`.
- On arrival: set `at = pointId`, read `getObjects()` (latest state), call `onArrive`.
- Reactive rule: an effect watches `objects` + `cat.state.at`. If the cat is at the food
  point and foodBowl becomes 'full' → perform eating. Same for water → drinking.
  This is what makes "fill the bowl while the kitten is beside it" work without another tap.
- `tap()` rules:
  - If behavior is `walking`: do nothing and return `'walking'`.
  - If `sleeping`: no wake-up; show bubble 'zzz' and return `'sleeping'`.
  - If `hiding`: no reward; return `'hiding'` (screen shows the patience message).
  - If within the 1.5 s ignore period after annoyance: return `'annoyed'` (no hearts).
  - Rapid-tap annoyance: track tap timestamps within last 2 s. If ≥ 4 taps within 2 s →
    immediately remove any heart particles and 'hearts' bubble, perform `annoyed` (1200 ms,
    bubble 'space'), step ~8% away, ignore taps for 1.5 s, return `'annoyed'`.
  - Double-tap (mild annoyance): a tap arriving ≤ 400 ms after the previous tap (or while a
    gentle tap's 400 ms confirmation window is active) immediately cancels any hearts,
    'hearts' bubble, meow, and purr from the first tap and plays a mild annoyed reaction:
    `perform('annoyed', { ms: 700 })` — tail flick, ears back, no `'space'` bubble, no stepping
    away, and no tap-ignore period, returning `'quick'`. In Chapter 4 petting, double taps
    never count as pets.
  - Quick tap: a tap coming > 400 ms and < 600 ms after the previous tap (and under the full
    annoyance threshold) gets a small neutral reaction (brief nudge, no hearts, no bubble,
    no meow) and returns `'quick'`.
  - Gentle tap: a tap coming ≥ 600 ms after the previous tap → perform `nudging` (500 ms)
    then `happy` (900 ms) with bubble 'hearts', heart particles, and meow sound, return `'happy'`.
    Gentle taps not followed by another tap within 400 ms keep their hearts as normal with no added delay.
  - Hearts rule: heart particles are ONLY spawned from the gentle-tap path, never on every tap
    or on every 'happy' behavior.
- Autonomous scripted moves (e.g. "walks to empty bowl") must not start while a mini-game
  overlay is open or a walk is in progress.
- Never throw from timers; cleanup everything on unmount.

## 5. Kitten visual (`Kitten.jsx`)
- Single `<svg viewBox="0 0 200 200">` with groups: `tail, body, back-legs, front-paws,
  head, ears, eyes, mouth, whiskers, cheeks`. Ginger body (#E9AE72), cream belly/muzzle
  (#F7F1E5), pink nose/inner ears (#DDA5AF), cocoa outlines (#51453D, 3px, round joins).
- Props: `behavior`, `size`, `mood` (optional override), `cone` (optional boolean, default
  `false` — soft pale-blue protective E-collar with face visible). Expression is derived from behavior:
  - eyes: open (default) / closed arcs (happy, sleeping, eating) / narrowed (annoyed) / wide (hiding) / squeezed shut tight arcs (yawning) / droopy half-closed (unwell)
  - mouth: small "w" (default) / open (meowing) / flat (annoyed, hesitating) / tall open oval with pink inside & tiny tongue (yawning) / subtle sad downturn (unwell)
  - head & ears: tilted slightly up/back, ears slightly back (yawning) / lowered (unwell)
- Pose via CSS class on the root: `kitten--{behavior}`. Keyframes live in index.css.
- Positioning container (CatActor) and the animated sprite (Kitten) are SEPARATE elements so
  movement transitions and pose animations run at the same time. Facing flip = `scaleX(-1)`
  on an intermediate wrapper, never on the positioning container.
- 'sleeping' renders a curled pose (body ellipse, head tucked, tail wrapped) — a different
  group arrangement, not just closed eyes.
- 'unwell' renders a flat prone pose (lying down flat, not curled; lowered ears; droopy
  half-closed eyes; limp tail on the floor; very slow gentle breathing; calm and non-scary).
- 'rolling' renders a playful rolled-over pose (lying on back/side, cream belly up, all four
  paws loosely up in the air, curved tail on the floor, happy half-closed eyes, gently rocking
  side to side with wiggling paws; static belly-up pose under reduced motion).
- 'presenting' renders a side-profile lordosis pose (front chest and forearms crouched flat on
  the floor, sloped back rising to elevated hindquarters, alternating hind-paw treading, tail
  angled behind; static pose under reduced motion).
- 'hiding' is rendered by HidingBox: box front drawn OVER the kitten's head peeking out.

## 6. Room config (`config/room.js`, Phase 2)
```js
export const ROOM_POINTS = {
  home:       { x: 50, y: 68, facing: 'right' },
  foodBowl:   { x: 22, y: 86, facing: 'left'  },  // cat stands slightly right of the bowl
  bed:        { x: 20, y: 52, facing: 'left'  },  // cat rests on plush cushion
  bedFront:   { x: 20, y: 58, facing: 'left'  },  // cat stands in front facing the bed
  ...
};
export const ROOM_OBJECTS = [
  { id: 'foodBowl', point: 'foodBowl', x: 14, y: 80, w: 14 }, // object drawn at x,y (%), width % of room
  ...
];
```
Room is a fixed-aspect box (e.g. aspect-[3/4]) so % positions are stable on all screens.

## 7. Audio (`audio/sfx.js`, `audio/synth.js`, `audio/music.js`)
- `initAudio()` called on first user tap (creates/resumes shared `AudioContext`). Before that, audio no-ops.
- `play(name)` where name ∈ `meow, meowHungry, calling, purr, eat, drink, scratch, success, wrong, pop`.
- Allowed recorded files in `public/sounds/` (always loaded via `${import.meta.env.BASE_URL}sounds/...`, never a leading `/`):
  `meow-1.mp3`, `meow-2.mp3`, `meow-3.mp3`, `meow-hungry.mp3`, `cat-calling.mp3`, and `music.mp3`.
- File-based meows (`meow`, `meowHungry`): fetched right after the first user tap, decoded once into reusable `AudioBuffer`s.
  `meow` picks randomly among `meow-1/2/3.mp3` (never the same file twice in a row) with `playbackRate` in `0.95–1.05`.
  `meowHungry` plays `meow-hungry.mp3` (or a `meow` buffer at `playbackRate ~0.9` if `meow-hungry.mp3` failed to load).
  If any meow file fails to load or is not yet decoded, silently falls back to the synthesized `meow` / `meowHungry` in `synth.js` with no lag.
- File-based calling (`calling`): loads `cat-calling.mp3` lazily only when the Chapter 5 sterilization intro screen opens; plays at
  volume ~0.4 with short fade-in/out, non-overlapping, stopping immediately on Continue/unmount/mute, with silent fallback to `meow`.
- Synthesized sounds (`synth.js`): `purr` (low ~25 Hz amplitude-modulated noise, 1.2 s), `eat`, `drink`, `scratch`, `success`
  (2–3 note arpeggio), `wrong` (soft gentle tone), `pop`, plus synthesized `meow` / `meowHungry` fallbacks.
- Background music (`audio/music.js`): loads `music.mp3` lazily after the first user tap and loops gaplessly via Web Audio
  (`AudioBufferSourceNode` with `loop = true`) at volume ~0.25 (2 s fade-in). Controlled independently via `musicOn` (`TOGGLE_MUSIC`);
  ducks to ~0.08 while `calling` plays; fades to silence on Chapter 6 scenario screens and while `EmergencyModal` is open; pauses when
  the browser tab is hidden and resumes when visible; fails silently.
- Per-sound throttle (e.g. meow at most once per 800 ms). Only one purr or calling sound at a time.
- Respects `soundOn` (SFX) and `musicOn` (music) independently. Everything wrapped in try/catch — audio failures are silent.
