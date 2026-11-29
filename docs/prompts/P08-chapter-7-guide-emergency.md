# Phase 8 — Chapter 7 (Ready to Adopt), Reference Guide, Emergency polish

Read first: `AGENTS.md`. Text from `CH7`, `GUIDE`, `EMERGENCY`, `CH6.emergencyCard`.

## Chapter 7
- step 0: `CH7.intro`. The 10 `CH7.checklist` items as large tappable rows with round
  checkboxes (TOGGLE_CHECKLIST). Small kitten in the corner that does a little happy hop on
  each tick. "I promise" button enabled only when all 10 are ticked.
- step 1 (graduation): warm background with bunting/paw confetti. Kitten walks in from the
  side to center, nudges toward the player, big heart burst + success sound hook.
  `CH7.graduationTitle`, `CH7.graduation`, "🎓 `completeBadge`" badge (FINISH_GAME, set
  `completed: true`). Buttons: `reviewGuide` (opens GuideModal), `restart` (reset confirm).
  `CH7.notApproval` in small text below.
- `chapter === 8` (already finished, e.g. after refresh) shows the same graduation screen.

## Reference Guide (`GuideModal.jsx`)
- Full-screen sheet, title `GUIDE.title`, search input (`searchPlaceholder`) that filters
  sections by title AND point text (case-insensitive), `noResults` if empty.
- 16 accordion sections (emoji + title; tap to expand bullet points). Only one open at a
  time is fine. Keyboard accessible (button elements, aria-expanded).
- Reachable from the TopBar on every screen (including chapter 1) and from graduation.
- Small footer: `CONTENT_REVIEW_NOTICE` from medical.js.

## Emergency modal polish
- Make sure it renders the full `CH6.emergencyCard` (urgent list, advice list, never line,
  disclaimer) and contacts block. Big pink header. Opening it never changes game progress.

## Done when
- Checklist gating works; graduation persists after refresh.
- Guide search for "litter" shows the relevant sections; "zzzz" shows no-results.
- Guide and Emergency open from chapter 1 without having played anything.
- Build passes; screenshots of graduation, guide (one section open) and emergency modal.
