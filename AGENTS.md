# My First Cat — Project Rules (always on)

A mobile-first educational web game for an animal shelter. Players adopt a virtual
kitten and learn cat care across 7 short chapters (~13 minutes total).

## Hard constraints
- Stack: React + Vite + Tailwind CSS. Plain JavaScript (JSX), no TypeScript.
- State: React useState / useReducer / useEffect + Context. No Redux, Zustand, etc.
- Persistence: localStorage only. No backend, no database, no auth, no paid APIs.
- No game engines (no Phaser, Unity, Three.js, PixiJS). No physics, no pathfinding.
- No real-time waiting, no hunger/thirst decay, the kitten never dies, no guilt messages.
- Do NOT add npm packages beyond: react, react-dom, vite, @vitejs/plugin-react,
  tailwindcss and its required peer packages. Ask before adding anything else.

## Single sources of truth — read, never duplicate
- `docs/ARCHITECTURE.md` — folder layout, game-state shape, cat controller API. Follow it exactly.
- `src/config/content.js` — ALL educational and UI copy. Import text from here.
  Never write educational/medical text inline in components. Never invent medical facts.
  If text you need is missing, add a clearly marked `// TODO(review)` entry to content.js.
- `src/config/contacts.js` — shelter / vet contacts. Never invent phone numbers or addresses.
- `src/config/medical.js` — milestone ages and disclaimers.

## Assets
- Exactly two image files are allowed in `src/assets/`: `cat-beach-logo.svg` and `cat-beach-banner.svg` (both imported via Vite module import; do not edit them or reference `.webp`, `.png`, or other image paths). Exactly six audio files are allowed in `public/sounds/`: `meow-1.mp3`, `meow-2.mp3`, `meow-3.mp3`, `meow-hungry.mp3`, `cat-calling.mp3`, and `music.mp3` (loaded via `${import.meta.env.BASE_URL}sounds/...` with silent fallback; never a hard-coded leading `/`).
- Kitten and room objects are inline SVG React components. Item cards may use emoji icons.
- All other sound effects (plus meow/calling fallbacks) are synthesized with the Web Audio API (see ARCHITECTURE.md). Game must work muted.

## Visual style
- Cozy, pastel, rounded, casual mobile game (not a dashboard or quiz website).
- Palette (Tailwind theme names): cream #F7F1E5, sage #8FAF98, ginger #E9AE72,
  pink #DDA5AF, sky #91AEC6, cocoa #51453D. Text in cocoa on cream.
- Touch targets ≥ 48px. Rounded-2xl cards and buttons. Minimal text per screen.
- Design for a 390×844 phone viewport first; center a max-w-md column on desktop.
- Respect `prefers-reduced-motion`: disable bounces/particles, keep instant state changes.

## Working rules
- Only build what the current phase prompt asks for. Do not start future phases.
- Do not rewrite or restyle files from earlier phases unless the prompt says so.
- Keep components small (< 200 lines). Reusable UI goes in `src/components/ui/`.
- Every timer (setTimeout/setInterval) must be cleared on unmount or when superseded.
- After each phase: run `npm run build`, fix all errors, then test in the browser at a
  390px-wide viewport and list what you verified and anything left unfinished.
- After ANY change, run every item in docs/SMOKE_TEST.md in the browser before reporting done, and list the results.
