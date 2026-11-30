# My First Cat — Phase 9 Full QA Report

**Date:** 2026-11-30  
**Viewports Tested:** `360×800` (small mobile), `390×844` (primary mobile target), `1280×800` (desktop)  
**Environments Tested:** `npm run dev` (`http://localhost:5173/`) and `npm run build` + `npm run preview` (`http://localhost:4173/my-first-cat/`)  
**Console / Network Errors:** `0` console errors, `0` uncaught exceptions, `0` failed network requests

---

## 1. Measured Playtime

- **Fresh Reset → Graduation Completion (`390×844`):** **8 minutes 13 seconds** (`493 s`, measured from confirming Reset to Chapter 1 step 0 at `08:29:24Z` through clicking `"I promise"` on Chapter 7 at `08:37:37Z`, including reading lessons, testing wrong-answer explanations, mid-chapter reloads, and optional scratching bonus).
- **Estimated First-Time Unhurried Reader Pace:** **~10–13 minutes** (comfortably `<= 15 minutes`).

---

## 2. Phase 9 Full QA Checklist (15 / 15 PASS)

| # | QA Item | Result | Verification Evidence |
|---|---|---|---|
| 1 | Adopt + name a kitten; name appears everywhere afterward | **PASS** | Named `"Mochi"` in Ch1; verified `"Mochi"` rendered across Ch1 commitment, Ch2 shopping intro/pass, Ch3 dangers/scared kitten/settled cards, Ch4 daily prompts & lessons, Ch5 time jumps/prep/quizzes, Ch6 scenarios, Ch7 intro, and `"Pet Mochi"` `aria-label`s. |
| 2 | Tapping the kitten always gives a visible reaction | **PASS** | Verified in Ch1 (nudge + 💕 + naming card), Ch3 hiding (patience toast), Ch4/Ch5/Ch7 (`nudging` → `happy` + `'hearts'` on gentle tap; mild `annoyed` on double-tap; full `annoyed` + `'space'` bubble + step-away on rapid taps; `'zzz'` bubble while sleeping). Ch6 scenarios intentionally keep kitten taps as a silent no-op so diagnostic cues remain clear. |
| 3 | Kitten walks smoothly between objects; reacts differently to full vs empty bowls | **PASS** | Verified linear CSS `left`/`top` walk transitions + facing flips (`scaleX(-1)`/`scaleX(1)`). Full bowls trigger `eating`/`drinking`; empty bowls trigger `meowing` + `'food'`/`'water'` bubble + `meowHungry` SFX. |
| 4 | Filling a bowl while the kitten is beside it triggers eating/drinking | **PASS** | Verified in Ch4 Feed (`foodBowl` `empty` → `full` → `half` → `empty` with automatic `eating`) and Ch4 Water (`waterBowl` `empty` → `full` with automatic `drinking` and concentric water ripples). |
| 5 | Kitten eats, drinks, sleeps, plays and scratches | **PASS** | All 5 behaviors verified visually and audibly in Ch4 (`eating`, `drinking`, `sleeping` curled loaf, `playing` 3 catches, `scratching` bonus on sisal post). |
| 6 | Litter mini-game works | **PASS** | Scooped all 4 clumps (`dirty` → `partial`) + 3 sequential hygiene steps (`Top up fresh litter` → `Bag and dispose of waste` → `Wash your hands`) → tray became `clean` and kitten happily used tray (`usingLitter` → `happy`). Out-of-order tap showed `"First, ..."` hint. |
| 7 | All 7 chapters playable; wrong answers explain and allow retry | **PASS** | Played Ch1 → Ch7 from fresh Reset through Graduation. Tested wrong selections in Ch2 (`Cow's milk`), Ch3 (`frontDoor` zone & scared quiz), Ch4 (wrong food, out-of-order water/litter steps), Ch5 (out-of-order carrier step & Yes/No quizzes), and Ch6 (human medicine choice) — all displayed clear educational explanations, played soft gentle `wrong` tone, and allowed retry. |
| 8 | Medical scenarios feel urgent | **PASS** | Ch6 scenarios feature pink borders, `'unwell'` / `'hesitating'` + `'alert'` (`❗`) poses, chewed `LilyPot` visual, `role="alert"` urgent `🚨` lesson banners, automatic music fade-to-silence during scenarios 1–3, and direct access to `EmergencyModal` (big pink header). |
| 9 | Refresh in the middle of every chapter → resumes correctly | **PASS** | Verified `page.reload()` persistence mid-Ch1 (step 2), mid-Ch2 (step 1 money card), mid-Ch3 (`2 of 4` dangers spotted), mid-Ch4 (Feeding `✓`, Water active), mid-Ch5 (step 9 restless pacing), mid-Ch6 (Scenario 1), mid-Ch7 (`5/10` commitments), and on Graduation (`7/7`), plus `0 ms` instant reload after toggling `🎵` (`beforeunload`/`pagehide` flush in `GameContext.jsx`). |
| 10 | Corrupt the save → game starts fresh, no crash | **PASS** | Verified malformed JSON (`"{corrupt_json!!!"`), mismatched `version: 99`, out-of-bounds `chapter: 0` / `99`, and partial legacy saves missing `musicOn` — all safely fell back to `initialState` (Chapter 1) or merged defaults cleanly without crashing. |
| 11 | Guide and Emergency accessible from every screen | **PASS** | Verified opening `📖` (`GuideModal`) and `"🚨 Emergency"` (`EmergencyModal`) via `z-[1000]` portal from Ch1 (before playing anything), Ch3/Ch4/Ch5/Ch6 Room screens, Ch7 checklist, and Graduation, closing cleanly via `Escape` without altering game progress. |
| 12 | Muted game is fully playable; no console errors anywhere | **PASS** | Toggled both `🔊` (`Sound off`) and `🎵` (`Music off`) and completed Ch6 scenarios and UI transitions muted with `0` console errors across the entire run. |
| 13 | Spam-tap test in chapter 4 (objects + kitten) → no stuck states | **PASS** | Rapidly tapped out-of-turn room objects (`WaterBowl`, `LitterTray`, `ScratchingPost`, `CatBed`) and spam-tapped `CatActor` 6× + keyboard `Enter`/`Space` — `0` stuck states and `0` console errors; completed all 5 Ch4 missions cleanly afterward. |
| 14 | Total playtime for a first-time player ≤ 15 minutes | **PASS** | Measured at **8m 13s** (`<= 15 minutes`). |
| 15 | `npm run build` passes; `npm run preview` works | **PASS** | `vite build` succeeded in `2.23s` with 0 warnings/errors; `vite preview` at `http://localhost:4173/my-first-cat/` served HTML, JS, CSS, `music.mp3`, and `cat-calling.mp3` with HTTP `200` and `0` errors. |

---

## 3. Smoke Test Checklist (`docs/SMOKE_TEST.md`) Summary

- **Ch1 (`Tap kitten → 'meow' + naming card; adopt advances to Ch2`):** **PASS**
- **Ch2 (`Wrong basket explanations; 9-item right basket passes`):** **PASS**
- **Ch3 (`Place 7 items, spot 4 dangers; 1 kitten emerges on right quiz`):** **PASS**
- **Ch4 Feed/Water (`Bowl-center tap opens sheet; auto eat/drink + SFX`):** **PASS**
- **Ch4 Litter (`4 clumps + 3 steps clean tray; kitten uses tray happily`):** **PASS**
- **Ch4 Play (`3 catches trigger lessons; optional post scratch + 'scratch' SFX`):** **PASS**
- **Ch4 Rest (`Yawn + sleep ignores taps; slow pets = 💕 + 'purr'; double tap = mild annoyed`):** **PASS**
- **Ch5 (`+15% TimeJumps; carrier; vax Room quiz; restless pace + lazy 'calling' ducks music; cone + aftercare; spay quiz`):** **PASS**
- **Ch6 (`Intro 'unwell'; 3 scenarios fade music silent; urinary hesitating+alert; lily pot; cat tap silent no-op; 🚨 help`):** **PASS**
- **Ch7 (`Corner kitten hops; 'I promise' gated 10/10; graduation walk-in + nudge + 💕 + cat.tap(); refresh persists; Restart confirm`):** **PASS**
- **Guide, Emergency & Audio (`TopBar fits 360px/390px/1280px; music lazy-starts & fades on Emergency; Guide search 'litter'/'zzzz' & 16 accordions; Escape closes`):** **PASS**
- **Persistence & Console (`Refresh resumes everywhere; corrupt save resets; muted playable; 0 console errors`):** **PASS**

---

## 4. Audio, Background Music & TopBar Verification

### Sound Effects (`src/audio/sfx.js` + `src/audio/synth.js`)
- **Recorded meows (`meow-1.mp3`, `meow-2.mp3`, `meow-3.mp3`, `meow-hungry.mp3`):** Confirmed **0** pre-tap network requests; all 4 meow recordings are fetched right after the first user tap via `${import.meta.env.BASE_URL}sounds/...` (`HTTP 200` on both `dev` and `preview` at `/my-first-cat/sounds/...`), decoded once into reusable `AudioBuffer`s, and reused with **0** re-fetches. `'meow'` picks randomly among `meow-1/2/3.mp3` (never the same recording twice in a row) with `playbackRate` in `0.95–1.05` (`800 ms` throttle), and `'meowHungry'` plays `meow-hungry.mp3` (with `0.9x` meow fallback and silent synthesized `synth.js` fallback if unavailable or not yet decoded, never adding lag).
- **Chapter 4 gentle pets → `'purr'` (one at a time):** Confirmed wired in `Chapter4Day.jsx` (`restPhase === 'petting'` when `tapResult === 'happy'`) and `CelebrationOverlay.jsx`; `sfx.js` enforces single-instance non-overlapping `purr` and `stop('purr')` cancels on double-tap or unmount.
- **Mission cues → `'meowHungry'`; active behaviors → `'eat'`, `'drink'`, `'scratch'`; UI/completion → `'pop'`, `'success'`, soft `'wrong'`:** All verified; `yawning`, `rolling`, `unwell`, `sleeping`, `annoyed`, and Ch6 scenario kitten taps produce **no** sound.
- **Recorded `'calling'` (`public/sounds/cat-calling.mp3`):** Confirmed **0** network requests at app startup and across Ch1–Ch4 & Ch5 Steps 0–8; fetched lazily (`HTTP 200`) only when Ch5 Step 9 (`SterilizationIntroStep`) mounted on both `dev` (`/sounds/cat-calling.mp3`) and `preview` (`/my-first-cat/sounds/cat-calling.mp3`). Plays at peak gain `0.4` with fade-in/out at most once per 4-step loop, stops on Continue/unmount/mute, and falls back silently to synthesized `meow` on error.

### Background Music (`src/audio/music.js`)
- **Lazy start & gapless loop:** Confirmed **0** requests before first user tap; `music.mp3` fetched (`HTTP 200`) immediately after first user tap on both `dev` and `preview` (`/my-first-cat/sounds/music.mp3`), looping gaplessly via Web Audio `AudioBufferSourceNode` (`loop = true`) at volume `0.25` with a `2.0 s` fade-in.
- **Independent `🎵` toggle & persistence:** Toggling `🔊` (`TOGGLE_SOUND`) does not mute music and toggling `🎵` (`TOGGLE_MUSIC`) does not mute SFX; `musicOn` persists in `localStorage` across immediate and delayed reloads.
- **Ducking, silencing & tab visibility:** Ducks smoothly to `0.08` while `'calling'` plays; fades to `0` during Chapter 6 scenario screens (steps 1–3) and whenever `EmergencyModal` is open, fading back afterward; pauses on `document.hidden` (`visibilitychange`) and resumes from saved offset when visible.

### TopBar 5-Button Layout Measurements
- **`360×800`:** Header `360 × 64.8 px` (`0` overflow). Single row (`y = 8`, `height = 48`): `🔊` `48×48`, `🎵` `48×48`, `📖` `48×48`, `"🚨 Emergency"` `91.2×48` (unclipped), `⟲` `48×48` (right edge `354 <= 360`).
- **`390×844`:** Header `390.4 × 64.8 px` (`0` overflow). Single row (`y = 8`, `height = 48`): `🔊` `48×48`, `🎵` `48×48`, `📖` `48×48`, `"🚨 Emergency"` `91.2×48` (unclipped), `⟲` `48×48` (right edge `384.4 <= 390.4`).
- **`1280×800` Desktop:** Centered `448 px` (`max-w-md`) column at `x = 416`; all 5 buttons on one row (`y = 8`, `height = 48`) showing `"📖 Guide"` (`65×48`) and `"🚨 Emergency"` (`97.7×48`).

---

## 5. Known Limitations & Optional Polish Suggestions

### Known Limitations
1. **iOS Silent Switch Behavior:** Because Web Audio API respects the hardware Ring/Silent switch on iOS Safari, players with their physical iPhone mute switch enabled will hear no audio even when in-game `🔊` / `🎵` toggles are on. All gameplay cues remain 100% visual (thought bubbles, particles, toasts, and text) so muted play is unaffected.
2. **In-Flight Cat Position Not Persisted (By Design):** Per `docs/ARCHITECTURE.md` §2, live mid-walk coordinates are not saved to `localStorage`; on refresh, the cat spawns cleanly at the current scene's initial point (`home` / `bed` / `center`) while preserving exact `chapter`, `step`, `daily`, `objects`, `quiz`, and `checklist` progress.
3. **Chapter 6 Scenario Overlap Near Highlighted Object:** In Chapter 6 Scenario 1 (`Loss of appetite`), the kitten stands directly beside `foodBowl`, so `FoodBowl`'s `56×56 px` touch target slightly overlaps the left edge of the kitten; both `FoodBowl` (`onObjectTap={() => {}}`) and `CatActor` (`blockCatTapCapture`) are intentional silent no-ops on that screen, so gameplay is unaffected.

### Optional Future Visual Polish Suggestions (Skipped per Polish Rule)
Per the Phase 9 Polish Rule (never alter gameplay timing, interactive element layout, copy, or the cat controller), the following optional embellishments were left untouched and are listed for optional future consideration:
- A dismissible or non-blocking chapter header badge animation on chapter transitions (instead of a 1 s blocking title card that would delay interaction).
- Additional subtle ambient wall/shelf SVG details in the Chapter 2 shop background.

---

## 6. Veterinary & Shelter Content Review Inventory

Before public shelter deployment, the shelter's veterinary and adoption teams must review **all** medical/educational text (`CONTENT_REVIEW_NOTICE`) and sign off on or fill in the items below.

### A. Shelter Contacts, Clinic Verification Date & Music Attribution (`null` placeholders to configure)
- **[src/config/contacts.js](file:///c:/Users/shann/Documents/gravity%20cat/src/config/contacts.js) (`L8–L25`)**: `CONTACTS.shelter` and `CONTACTS.emergencyVet` are currently `null` (hidden cleanly until configured), and `LAST_CHECKED` is currently `null` (rendering `EMERGENCY.notChecked` above the 17 Penang vet clinics until every clinic's opening hours are re-confirmed by phone).
- **[src/config/content.js](file:///c:/Users/shann/Documents/gravity%20cat/src/config/content.js) (`L583–L585`)**: `CREDITS.music` is currently `null`. Set to a non-empty attribution string if required by the license for `public/sounds/music.mp3` (automatically displayed in the `GuideModal` footer when non-empty).
- **[src/config/medical.js](file:///c:/Users/shann/Documents/gravity%20cat/src/config/medical.js) (`L7–L22`)**: Confirm `MEDICAL_MILESTONES` (`About 3 months old` / `About 6 months old`) and `MEDICAL_DISCLAIMER` match the shelter's protocol.

### B. Every `// TODO(review)` Entry in `src/config/content.js`

1. **Lines 27–29 (`UI.musicOn` / `UI.musicOff`)** — Music toggle accessibility labels:
   - `musicOn: 'Music on'`
   - `musicOff: 'Music off'`
2. **Lines 38–41 (`UI` TopBar short labels)** — Compact TopBar labels:
   - `progressLabel: 'Progress'`
   - `guideShort: 'Guide'`
   - `emergencyShort: 'Emergency'`
3. **Lines 197–202 (`CH3` UI feedback & counters)** — Chapter 3 room arrangement & danger spotting UI strings:
   - `spotTaken: 'That spot is taken — try another.'`
   - `tapToReturn: 'Tap a placed item on the map to return it to the tray'`
   - `dangersFoundCount: '{found} of {total} dangers spotted'`
   - `itemsPlacedCount: '{placed} of {total} items placed'`
   - `settledTitle: '{name} feels safe and settled!'`
4. **Lines 218–222 (`CH4` sequencing hints & modal titles)** — Chapter 4 mission guidance & sheet headers:
   - `focusHint: "Let's take care of {mission} first."`
   - `orderHint: 'First, {step}.'`
   - `waterModalTitle: 'Fresh Water Routine'`
   - `litterModalTitle: 'Litter Tray Cleaning'`
5. **Lines 287–288 (`CH4.rest.timePasses`)** — Chapter 4 nap wake-up button label:
   - `timePasses: 'Time passes… ⏳'`
6. **Line 315 (`CH5.vaccine.lessons[2]`)** — **Veterinary review required** (kitten booster schedule):
   - `'Kittens usually need booster doses every 3–4 weeks until about 16–20 weeks old, then another booster later — your vet will set the exact schedule.'`
7. **Line 333 (`CH5.sterilization.restless`)** — **Veterinary review required** (sexual maturity / heat behavior description):
   - `'As cats mature, they may become restless — pacing, rolling and calling loudly. These can be signs they are becoming able to breed.'`
8. **Line 346 (`CH5.sterilization.recoverySteps[3]`)** — **Veterinary review required** (protective E-collar prep step):
   - `{ id: 'cone', text: 'Put on the protective cone (E-collar)', emoji: '🛡️' }`
9. **Lines 348–356 (`CH5.sterilization.aftercareTitle` & `CH5.sterilization.aftercare`)** — **Veterinary review required** (post-op recovery checklist):
   - `aftercareTitle: 'Recovery checklist'`
   - `'A protective cone (E-collar) stops licking and chewing at the wound and stitches, which can cause infection or reopen the wound. Keep it on for as long as your vet advises.'`
   - `'Keep your cat indoors, warm, calm and quiet. Limit running and jumping while they heal.'`
   - `'Check the wound every day. Call your vet if redness or swelling gets worse, or you see discharge, bleeding or an opening.'`
   - `'Do not bathe your cat or put anything on the wound unless your vet tells you to.'`
   - `'Only give medicine your vet has prescribed — never human medicine.'`
   - `'Call your vet if your cat stops eating, keeps vomiting, struggles to pee, or seems very unwell.'`
10. **Lines 369–371 (`CH5` checklist & paging UI labels)**:
    - `checklistHint: 'Tap each step in order.'`
    - `pageCounter: '{n} of {total}'`
11. **Lines 441–442 (`CH6.openEmergencyHelp`)** — Chapter 6 emergency modal button label:
    - `openEmergencyHelp: 'Open Emergency help'`
12. **Lines 470–471 (`CH7.promiseButton`)** — Chapter 7 commitment button label:
    - `promiseButton: 'I promise'`
13. **Line 533 (`GUIDE.sections` — `sterilization` point 5)** — **Veterinary review required** (Reference Guide E-collar bullet):
    - `'Use a protective cone (E-collar) as your vet advises to stop licking at the wound.'`
14. **Lines 572–580 (`EMERGENCY` Penang vet clinic directory labels & notices)**:
    - `clinicsTitle: 'Vet clinics in Penang'`
    - `callAhead: 'Opening hours can change — always call before you go. None of these clinics is confirmed as open 24 hours.'`
    - `lastChecked: 'Details last confirmed: {date}'`
    - `notChecked: 'Clinic details have not been confirmed yet.'`
    - `openLate: 'Open late'`
    - `call: 'Call'`
    - `directions: 'Directions'`
    - `showLateOnly: 'Show clinics open late'`
