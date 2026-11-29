# Phase 0 — Project setup, game state and app shell

Read first: `AGENTS.md`, `docs/ARCHITECTURE.md` §1–3. The files in `src/config/` already
exist — do not rewrite them.

## Goal
A running Vite + React + Tailwind app where you can click through 7 placeholder chapters,
with saved progress, a top bar and working Guide/Emergency/Reset modals.

## Build
1. Scaffold Vite + React (JavaScript) in the current folder WITHOUT deleting `AGENTS.md`,
   `docs/` or `src/config/`. Install and configure Tailwind. Add the palette from AGENTS.md
   as Tailwind colors (`cream, sage, ginger, pink, sky, cocoa`). Use a rounded friendly font
   stack (e.g. "Nunito", system-ui fallback — load Nunito from Google Fonts in index.html).
2. `src/state/reducer.js`, `storage.js`, `GameContext.jsx` exactly as ARCHITECTURE §2.
   Include all listed actions. `RECORD_QUIZ` must keep only the first attempt per question id.
3. `App.jsx`: mobile column (max-w-md, centered, min-h-dvh, cream background). Renders
   `TopBar` and the current chapter. Chapters 1–7 are placeholder components showing the
   chapter title + emoji from `CHAPTERS` in content.js and a "Complete chapter" button that
   dispatches `COMPLETE_CHAPTER`. `chapter === 8` shows a placeholder "Finished" screen.
4. `components/ui/`: `Button` (primary/secondary/ghost, ≥48px tall, rounded-2xl, press scale),
   `Card`, `Modal` (full-screen sheet on mobile, close button, Esc closes, focus trapped
   loosely), `ProgressBar`, `FeedbackToast` (success = sage, retry = pink; auto-hide 2.5 s).
5. `TopBar`: progress bar (completedChapters/7), sound toggle (🔊/🔇, dispatches
   TOGGLE_SOUND), 📖 Guide, 🚨 Emergency (pink, always visible), ⟲ Reset (opens confirm
   modal using `UI.resetConfirm`).
6. `EmergencyModal`: renders `EMERGENCY` + `CH6.emergencyCard` + contacts from
   `contacts.js` (show only non-null fields as tap-to-call `tel:` / `mailto:` links; if
   `hasAnyContact()` is false show `EMERGENCY.notConfigured`).
7. `GuideModal`: placeholder that lists `GUIDE.sections` titles only (full guide is Phase 8).
8. `?dev=1` in the URL renders `dev/DevPlayground.jsx` (empty placeholder for now) instead of the game.

## Do not
Build any real chapter content, the kitten, or sound yet.

## Done when
- `npm run build` passes with no errors or warnings you introduced.
- You can click "Complete chapter" 7 times and reach the Finished screen; progress bar fills.
- Refreshing the page keeps you on the same chapter.
- Manually setting the localStorage value to `{bad json` and refreshing starts a fresh game, no crash.
- Reset asks for confirmation and returns to chapter 1.
- Emergency modal opens on every chapter and shows the "not set up yet" message.
- Looks right at 390px wide and on a desktop window.
Report what you verified.
