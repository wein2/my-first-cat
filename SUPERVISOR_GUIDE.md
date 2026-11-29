# Supervisor guide — building "My First Cat" with Antigravity

## Why the original prompt struggles
The master brief is ~990 lines and mixes five kinds of content: hard constraints, visual
direction, game design, a behavior-system spec, and educational/medical copy. Given all of
it at once, an agent tends to (a) build a shallow version of everything, (b) forget
constraints by chapter 4, (c) invent medical text, and (d) reference image/sound files
that don't exist. Spec issues worth knowing about:

| Issue in the brief | How this kit resolves it |
|---|---|
| "4 hours" vs a 180-minute budget table | Ignore the time budget; work phase by phase |
| Asset folder lists .webp/.mp3 files that don't exist | All visuals are inline SVG, sound is synthesized; no file paths allowed |
| Asks to persist cat position/behavior but not in-flight movement | Cat is not persisted; it always restores to idle at home (stated in ARCHITECTURE) |
| Contextual table uses "sniffing", which isn't in the state list | Mapped to `hesitating` |
| "One tray per cat plus one", but only one tray in the room | Chapter 3 places two trays in separate zones; chapter 4 room shows one |
| Medical copy is scattered and partly unspecified | All copy pre-written in `src/config/content.js` (needs vet review) |
| No exact definition of "rapid tapping" | ≥4 taps in 2 s → annoyed (ARCHITECTURE §4) |
| Chapter 4 can mean 5 parallel missions | Made sequential: one objective per screen |

## The kit
```
AGENTS.md                      always-on rules (Antigravity loads it automatically)
docs/ARCHITECTURE.md           file layout, state shape, cat controller contract
src/config/content.js          ALL game text, including the medical content
src/config/contacts.js         shelter/vet contacts (null until the shelter fills them in)
src/config/medical.js          milestone ages + disclaimers
docs/prompts/P00 … P09         one prompt per phase
```

## Setup (once)
1. Create an empty folder, e.g. `my-first-cat/`, and unzip the kit into it.
2. `git init && git add -A && git commit -m "starter kit"`. Git is your undo button.
3. Open the folder as the workspace in Antigravity. In Customizations → Rules, check that
   `AGENTS.md` shows up as a workspace rule.
4. Use **Planning** mode (not Fast) with the strongest Gemini model available.

## Running each phase
Start a **new conversation for each phase** so the context starts fresh. Paste this,
changing the filename:

```
Execute the phase described in @docs/prompts/P00-setup-and-shell.md.
Follow @AGENTS.md and @docs/ARCHITECTURE.md strictly. Text comes from src/config/content.js.
First produce an implementation plan and task list and wait for my approval.
Build only this phase. When done, run the build, test it in the browser at 390px width,
and report against the "Done when" checklist, item by item.
```

Then:
1. **Review the plan before approving.** Reject it if it adds packages, mentions image/mp3
   files, adds TypeScript, or builds things from later phases.
2. Let it build. When it reports back, check the "Done when" list yourself in the browser
   (2–5 minutes).
3. If it passes: `git add -A && git commit -m "P00 done"`. If not: send the fix prompt below.
4. If a phase goes badly wrong after two fix attempts: `git reset --hard` to the last
   commit, start a new conversation and re-run the phase.

## Recommended order and checkpoints
| Phase | What you should see | Most likely failure |
|---|---|---|
| P00 Shell | Click through 7 placeholder chapters, refresh keeps place | Scaffolding wipes `src/config/` → restore from git |
| P01 Kitten | `?dev=1` shows a cute cat in 14 poses | Ugly or inconsistent cat → ask it to redraw in this phase, before anything else depends on it |
| P02 Room + brain | Cat walks to objects, eats when a bowl is filled beside it | Stuck in "walking" after fast taps; stale state on arrival |
| P03 Ch 1–2 | Name + shop with explanations | Hard-coded text instead of content.js |
| P04 Ch 3 | Room arranging, dangers, scared kitten | Only accepts one arrangement |
| P05 Ch 4a | Feed / water / litter with real cat movement | Fakes the cat animation instead of using the controller |
| P06 Ch 4b | Play, sleep, petting boundaries | Rapid taps still count as pets |
| P07 Ch 5–6 | Vet visits, quizzes, emergencies | Adds its own medical advice |
| P08 Ch 7 + Guide | Checklist, graduation, searchable guide | Guide only opens after finishing the game |
| P09 Polish + QA | Sound, reduced motion, QA_REPORT.md | Polishing breaks gameplay → check every QA item |

P01 and P02 are the most important phases. If the kitten and its brain are solid, the
chapters are mostly screens around them. Don't move on until P02's tests pass.

## Copy-paste fix prompts
**Failed checklist:**
```
These "Done when" items fail: <list>. What I see: <describe / attach screenshot>.
Fix only these. Don't refactor anything else. Re-test them and report.
```
**Scope creep:**
```
Stop. You changed files outside this phase: <files>. Revert those changes (git diff to check),
keep only work for this phase, and continue.
```
**Hard-coded or invented text:**
```
Move all user-facing text you wrote into src/config/content.js under the matching chapter key,
or use the existing entries. Do not add medical facts that aren't already in content.js.
```
**Cat glitches:**
```
Re-read docs/ARCHITECTURE.md §4. The cat controller must use the runId cancellation pattern,
read objects through a ref, and resolve walkTo with setTimeout. Audit useCatController.js
against §4 point by point, list deviations, then fix them.
```

## Before release (not for the agent)
- A shelter vet reviews `src/config/content.js` and `medical.js`.
- The shelter fills in `src/config/contacts.js`.
- Deploy: `npm run build`, then upload `dist/` to Netlify, Vercel or GitHub Pages (free tiers).

## Using Claude as the supervisor
After each phase, you can paste Gemini's report, screenshots, or the files it changed into
the Claude chat to get a review and the next fix prompt.
