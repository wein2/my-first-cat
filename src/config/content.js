// =============================================================================
// MY FIRST CAT — all educational and UI copy.
// Components must import text from here. Do not hard-code copy in components.
//
// REVIEW REQUIRED: All medical, safety and shelter-specific text must be reviewed
// by the shelter's veterinary team before public deployment.
// Use {name} anywhere to insert the player's kitten name (see fill()).
// =============================================================================

export const fill = (text, name) =>
  (text || '').replaceAll('{name}', name && name.trim() ? name.trim() : 'your kitten');

export const DEFAULT_CAT_NAME = 'Mochi';

export const UI = {
  appTitle: 'My First Cat',
  next: 'Next',
  continue: 'Continue',
  tryAgain: 'Try again',
  checkBasket: 'Check my basket',
  done: 'Done',
  close: 'Close',
  guide: 'Cat Care Guide',
  emergency: 'Emergency help',
  soundOn: 'Sound on',
  soundOff: 'Sound off',
  // TODO(review): Music toggle labels
  musicOn: 'Music on',
  musicOff: 'Music off',
  reset: 'Restart game',
  resetConfirm: 'Restart from the beginning? Your progress will be erased.',
  resetYes: 'Yes, restart',
  resetNo: 'Keep playing',
  correct: 'Nice!',
  notQuite: 'Not quite',
  simulationNote:
    'This is an educational game. Thought bubbles and scenarios are game cues, not medical signs or diagnoses.',
  // TODO(review): Short TopBar labels
  progressLabel: 'Progress',
  guideShort: 'Guide',
  emergencyShort: 'Emergency',
  // TODO(review): Embedded iframe full-screen link label
  openFullScreen: 'Open full screen ↗',
};

export const CHAPTERS = [
  { id: 1, title: 'Meet Your Kitten', emoji: '🏠' },
  { id: 2, title: 'Shopping for Your Cat', emoji: '🛒' },
  { id: 3, title: 'Home Sweet Home', emoji: '🛋️' },
  { id: 4, title: 'A Day in the Life', emoji: '☀️' },
  { id: 5, title: 'Growing Up', emoji: '📅' },
  { id: 6, title: 'Oh No! Something Is Wrong', emoji: '🩺' },
  { id: 7, title: 'Ready to Adopt', emoji: '🎓' },
];

// -----------------------------------------------------------------------------
// CHAPTER 1 — MEET YOUR KITTEN
// -----------------------------------------------------------------------------
export const CH1 = {
  rescueSign: 'Animal Rescue',
  intro: 'A little rescued kitten is waiting for a forever home.',
  tapHint: 'Tap the kitten to say hello',
  afterTap: 'They like you! 💕',
  namePrompt: 'What will you name your kitten?',
  namePlaceholder: 'e.g. Mochi',
  adoptButton: 'Adopt {name}',
  commitment:
    "Taking care of a cat is a lifelong commitment. Let's learn how to give your new friend a happy and healthy life!",
};

// -----------------------------------------------------------------------------
// CHAPTER 2 — SHOPPING
// required: true = necessity; false = distractor
// -----------------------------------------------------------------------------
export const CH2 = {
  intro: 'Before {name} comes home, pick everything a cat really needs.',
  hint: 'Tap items to add or remove them.',
  missingTitle: 'Still missing',
  wrongTitle: 'Rethink these',
  fixBasket: 'Fix my basket',
  basketCount: '{count} items selected',
  basketReviewTitle: "Let's check your basket",
  allGood: 'Perfect basket! {name} has everything they need.',
  items: [
    { id: 'kittenFood', emoji: '🥫', label: 'Kitten food', required: true,
      why: 'Choose a nutritionally complete food made for kittens. Growing kittens have different needs from adult cats.' },
    { id: 'foodBowl', emoji: '🥣', label: 'Food bowl', required: true,
      why: 'A clean, shallow bowl that is easy to wash.' },
    { id: 'waterBowl', emoji: '💧', label: 'Water bowl', required: true,
      why: 'Fresh water must be available at all times.' },
    { id: 'litterTrays', emoji: '🧺', label: 'Litter trays + scoop', required: true,
      why: 'Aim for one tray per cat plus one extra, and a scoop for daily cleaning.' },
    { id: 'litter', emoji: '🪣', label: 'Cat litter', required: true,
      why: 'A suitable, unscented litter that your cat is happy to use.' },
    { id: 'bedAndBox', emoji: '🛏️', label: 'Bed + hiding box', required: true,
      why: 'Cats need a comfy bed and a safe place to hide when they feel unsure.' },
    { id: 'toy', emoji: '🪶', label: 'Interactive toy', required: true,
      why: 'Daily play keeps cats fit, confident and less bored.' },
    { id: 'scratchingPost', emoji: '🪵', label: 'Scratching post', required: true,
      why: 'Scratching is a natural feline behavior. A suitable scratching post helps your cat express this behavior.' },
    { id: 'carrier', emoji: '🧳', label: 'Secure cat carrier', required: true,
      why: 'Needed for safe trips home and to the vet.' },
    { id: 'cowsMilk', emoji: '🥛', label: "Cow's milk", required: false,
      why: "Cats do not need cow's milk, and it can cause digestive upset." },
    { id: 'leftovers', emoji: '🍗', label: 'Human food leftovers', required: false,
      why: 'Leftovers are not balanced for cats, and some human foods (like onion, garlic, chocolate and grapes) are toxic to them.' },
    { id: 'costume', emoji: '🎀', label: 'Fancy cat costume', required: false,
      why: 'Not a necessity — and many cats find costumes stressful.' },
  ],
  money: {
    title: 'Caring for a cat costs money',
    points: [
      { emoji: '🔁', text: 'Food and litter are ongoing, regular expenses.' },
      { emoji: '💉', text: 'Vaccinations, parasite prevention and vet check-ups cost money.' },
      { emoji: '⚠️', text: 'Unexpected illness or injury can happen to any cat.' },
      { emoji: '🐷', text: 'Set aside emergency savings (or look into pet insurance) before you adopt.' },
    ],
  },
};

// -----------------------------------------------------------------------------
// CHAPTER 3 — HOME SWEET HOME
// -----------------------------------------------------------------------------
export const CH3 = {
  arrangeIntro: 'Choose an item, then tap the best spot for it.',
  arrangeDone: 'Lovely! Every item has a good spot.',
  litterRule:
    'Tip: provide one litter tray per cat plus one extra, in separate quiet places. That is why you have two trays!',

  // Each zone holds ONE item. Several valid arrangements are possible.
  zones: [
    { id: 'kitchen', label: 'Kitchen corner', emoji: '🍳' },
    { id: 'diningNook', label: 'Quiet dining nook', emoji: '🪴' },
    { id: 'laundry', label: 'Quiet laundry corner', emoji: '🧺' },
    { id: 'spareBath', label: 'Spare bathroom corner', emoji: '🛁' },
    { id: 'livingRoom', label: 'Living room, by the sofa', emoji: '🛋️' },
    { id: 'bedroomNook', label: 'Calm bedroom nook', emoji: '🌙' },
    { id: 'underStairs', label: 'Cozy spot under the stairs', emoji: '📦' },
    { id: 'frontDoor', label: 'Busy spot by the front door', emoji: '🚪',
      badReason: 'The front door is busy and noisy, and it is an escape risk. Choose a calmer spot.' },
    { id: 'speakers', label: 'Next to the loud TV speakers', emoji: '🔊',
      badReason: 'Loud noise can stress cats. Choose a quieter spot.' },
  ],

  placeItems: [
    { id: 'foodBowl', label: 'Food bowl', emoji: '🥣', goodZones: ['kitchen', 'diningNook'],
      good: 'A quiet, clean feeding area.',
      wrong: 'Food belongs in a quiet, clean spot — and well away from litter trays.' },
    { id: 'waterBowl', label: 'Water bowl', emoji: '💧', goodZones: ['kitchen', 'diningNook', 'livingRoom'],
      good: 'Easy to reach and away from the litter.',
      wrong: 'Water should be easy to reach and away from litter trays.' },
    { id: 'litterA', label: 'Litter tray 1', emoji: '🧺', goodZones: ['laundry', 'spareBath'],
      good: 'Quiet, easy to reach and away from food and water.',
      wrong: "Cats don't like to toilet near where they eat, drink or sleep. Pick a quiet spot away from food and water." },
    { id: 'litterB', label: 'Litter tray 2', emoji: '🧺', goodZones: ['laundry', 'spareBath'],
      good: 'A second tray in a separate spot — one per cat plus one.',
      wrong: "Cats don't like to toilet near where they eat, drink or sleep. Pick a quiet spot away from food and water." },
    { id: 'bed', label: 'Cat bed', emoji: '🛏️', goodZones: ['bedroomNook', 'underStairs'],
      good: 'Comfortable and undisturbed — perfect for naps.',
      wrong: 'Beds need a calm, undisturbed spot where your cat can rest.' },
    { id: 'scratchingPost', label: 'Scratching post', emoji: '🪵', goodZones: ['livingRoom', 'bedroomNook'],
      good: 'Stable and easy to reach, near where the family spends time.',
      wrong: 'Place the post somewhere stable and easy to reach — cats often like to scratch in shared living areas.' },
    { id: 'hidingBox', label: 'Hiding box', emoji: '📦', goodZones: ['underStairs', 'bedroomNook'],
      good: 'A quiet, safe corner to retreat to.',
      wrong: 'A hiding box should be in a quiet, safe corner.' },
  ],

  dangerIntro: 'Tap everything that could be dangerous for {name}.',
  dangerDone: 'Great eye! Your home is now kitten-safe.',
  dangerObjects: [
    { id: 'window', emoji: '🪟', label: 'Open window / balcony', dangerous: true,
      feedback: 'Cats can fall or escape. Secure windows and balconies with screens or netting, and keep doors closed.' },
    { id: 'lily', emoji: '🌷', label: 'Lily plant', dangerous: true,
      feedback: 'Lilies are extremely toxic to cats — even pollen or vase water can cause life-threatening kidney damage. Keep them out of the home.' },
    { id: 'medicine', emoji: '💊', label: 'Paracetamol tablets', dangerous: true,
      feedback: 'Human medicines like paracetamol can be deadly to cats. Store all medication locked away.' },
    { id: 'ribbon', emoji: '🧵', label: 'Loose ribbon / string', dangerous: true,
      feedback: 'Swallowed string can cause serious internal injury. Put it away after supervised play.' },
    { id: 'post', emoji: '🪵', label: 'Scratching post', dangerous: false,
      feedback: 'This one is safe — and helpful!' },
    { id: 'box', emoji: '📦', label: 'Cardboard box', dangerous: false,
      feedback: 'Safe! Cats love a cozy box to hide in.' },
  ],
  windowsEmphasis: 'Always secure windows, balconies and doors to prevent falls and escapes.',

  scaredIntro: '{name} is hiding in the box and peeking out nervously. What should you do?',
  scaredChoices: [
    { id: 'pull', text: 'Pull {name} out of the box', correct: false,
      feedback: 'Forcing a scared kitten out can make them more frightened and less trusting.' },
    { id: 'visitors', text: 'Invite friends over to play', correct: false,
      feedback: 'New people and noise can be overwhelming for a cat who is still settling in.' },
    { id: 'quiet', text: 'Give a quiet space and let {name} come out when ready', correct: true,
      feedback: 'Exactly. Let your kitten approach you in their own time.' },
  ],
  scaredLesson:
    'New cats often need time to adjust. Keep things calm, and keep an eye on eating, drinking and toileting. Contact a vet if you notice anything worrying.',
  hidingTapMessage: 'Be patient — {name} will come out when they feel safe.',
  // TODO(review): Chapter 3 UI labels for room placement and danger spotting
  spotTaken: 'That spot is taken — try another.',
  tapToReturn: 'Tap a placed item on the map to return it to the tray',
  dangersFoundCount: '{found} of {total} dangers spotted',
  itemsPlacedCount: '{placed} of {total} items placed',
  settledTitle: '{name} feels safe and settled!',
};

// -----------------------------------------------------------------------------
// CHAPTER 4 — A DAY IN THE LIFE
// -----------------------------------------------------------------------------
export const CH4 = {
  intro: "It's {name}'s first full day at home. Complete today's care missions!",
  missions: [
    { id: 'feeding', label: 'Feeding', emoji: '🥣' },
    { id: 'water', label: 'Fresh water', emoji: '💧' },
    { id: 'litter', label: 'Clean litter', emoji: '🧹' },
    { id: 'play', label: 'Play time', emoji: '🪶' },
    { id: 'rest', label: 'Rest & bonding', emoji: '💤' },
  ],
  allDone: 'Amazing day! {name} is fed, clean, happy and well rested.',
  // TODO(review): UI labels for Chapter 4 sequencing, hints and modals
  focusHint: "Let's take care of {mission} first.",
  orderHint: 'First, {step}.',
  waterModalTitle: 'Fresh Water Routine',
  litterModalTitle: 'Litter Tray Cleaning',

  feeding: {
    prompt: '{name} is sitting by the empty bowl. Tap the bowl to serve a meal.',
    choiceTitle: 'What will you serve?',
    choices: [
      { id: 'kittenFood', emoji: '🥫', text: 'Complete kitten food', correct: true,
        feedback: 'Great choice!' },
      { id: 'milk', emoji: '🥛', text: "Cow's milk", correct: false,
        feedback: "Cats do not need cow's milk, and it can cause digestive upset." },
      { id: 'leftovers', emoji: '🍗', text: 'Human food leftovers', correct: false,
        feedback: 'Leftovers are not balanced for cats and some human foods are toxic to them.' },
    ],
    portionLesson:
      "Follow the food's feeding guide and your vet's advice for portions. How much a cat needs depends on age, weight, health and the food you use.",
    alreadyFed: "{name} has already had this meal. Not every meow means hunger — sometimes it's a hello!",
  },

  water: {
    prompt: '{name} wants a drink. Tap the water bowl.',
    steps: [
      { id: 'empty', text: 'Empty the old water', emoji: '🫗' },
      { id: 'wash', text: 'Wash the bowl', emoji: '🧽' },
      { id: 'refill', text: 'Refill with fresh water', emoji: '🚰' },
    ],
    lesson: 'Fresh drinking water should always be available — even if your cat eats wet food.',
  },

  litter: {
    prompt: '{name} sniffs the tray and hesitates. It needs cleaning!',
    scoopHint: 'Tap each clump to scoop it',
    steps: [
      { id: 'topUp', text: 'Top up fresh litter', emoji: '🪣' },
      { id: 'dispose', text: 'Bag and dispose of waste', emoji: '🗑️' },
      { id: 'wash', text: 'Wash your hands', emoji: '🧼' },
    ],
    lessons: [
      'Scoop the litter at least once a day.',
      'Wash and refresh the whole tray regularly.',
      'Notice any unusual urine or stool.',
      'A cat straining with little or no urine may be an emergency — call a vet immediately.',
    ],
  },

  play: {
    prompt: '{name} is ready to play! Tap the toy to move it.',
    progress: 'Catches: {n}/3',
    lessons: [
      'Cats need regular interactive play every day.',
      'Let your cat catch the toy — it completes the "hunt" and feels satisfying.',
      'Never use your hands or feet as toys.',
      'Put strings and wand toys away after supervised play.',
    ],
    scratchOptional: 'Bonus: tap the scratching post',
    scratchLesson: 'Scratching keeps claws healthy and marks territory. Give your cat good surfaces to scratch.',
  },

  rest: {
    prompt: '{name} looks sleepy. Make the bed cozy and quiet.',
    prepSteps: [
      { id: 'blanket', text: 'Add a soft blanket', emoji: '🧣' },
      { id: 'quiet', text: 'Turn down the TV', emoji: '🔇' },
    ],
    sleepingTap: 'Shh… {name} is sleeping. Let them rest.',
    sleepFact: 'Cats sleep a lot — often 12–16 hours a day, and kittens even more.',
    // TODO(review): Button label for waking up after resting
    timePasses: 'Time passes… ⏳',
    wakeUp: '{name} woke up from a nap. Try some gentle pets!',
    petHint: 'Tap gently to pet',
    annoyed: 'Cats sometimes need personal space. Let your cat choose when it wants attention.',
    bondDone: '{name} is purring. You respected their space — that builds trust!',
  },

  bubbles: {
    food: '🍽️', water: '💧', litter: '🧻', toy: '🪶', hearts: '💕', zzz: '💤', alert: '❗', space: '💭',
  },
};

// -----------------------------------------------------------------------------
// CHAPTER 5 — GROWING UP (illustrative ages are in medical.js)
// -----------------------------------------------------------------------------
export const CH5 = {
  vaccine: {
    timeJump: '{name} is growing fast!',
    carrierPrompt: 'Get the carrier ready for the trip to the vet.',
    carrierSteps: [
      { id: 'blanket', text: 'Add a familiar blanket', emoji: '🧣' },
      { id: 'catIn', text: 'Gently place {name} inside', emoji: '🐱' },
      { id: 'latch', text: 'Close and check the latch', emoji: '🔒' },
    ],
    lessons: [
      'Kittens need core vaccinations to protect them from serious diseases.',
      'Vaccinations can start before three months of age.',
      'Kittens usually need booster doses every 3–4 weeks until about 16–20 weeks old, then another booster later — your vet will set the exact schedule.', // TODO(review)
      'Indoor cats still need preventive healthcare.',
      'Keep your vaccination records safe.',
      'Deworming and cat-safe parasite prevention are important too — never use dog products on cats.',
      'Book future appointments as your vet advises.',
    ],
    questions: [
      { id: 'q_indoor_vax', text: 'Does an indoor cat still need appropriate vaccinations?', answer: true,
        right: 'Yes! Germs can come in on shoes and clothes, and indoor cats can escape or need boarding.',
        wrong: 'Actually, yes. Germs can come in on shoes and clothes, and indoor cats can escape or need boarding.' },
      { id: 'q_one_vax', text: 'Does one kitten vaccination give lifelong protection?', answer: false,
        right: 'Right — kittens need a series of doses and later boosters, as your vet advises.',
        wrong: 'Not quite — kittens need a series of doses and later boosters, as your vet advises.' },
    ],
  },
  sterilization: {
    timeJump: '{name} is growing up!',
    intro: 'Time to talk about spaying (female cats) and neutering (male cats).',
    restless: 'As cats mature, they may become restless — pacing, rolling and calling loudly. These can be signs they are becoming able to breed.', // TODO(review)
    lessons: [
      'Prevents accidental pregnancy — cats can get pregnant surprisingly young.',
      'Helps reduce the number of unwanted kittens needing homes.',
      'Can have health and behavior benefits, such as less roaming, spraying and fighting.',
      "Follow your vet's preparation and recovery instructions exactly.",
      'Watch your cat closely while they recover, and call the vet if you are worried.',
    ],
    recoveryPrompt: 'Prepare a calm recovery space for {name}.',
    recoverySteps: [
      { id: 'quietRoom', text: 'Choose a quiet, warm room', emoji: '🚪' },
      { id: 'softBed', text: 'Low, soft bed (no jumping)', emoji: '🛏️' },
      { id: 'nearby', text: 'Water and litter close by', emoji: '💧' },
      { id: 'cone', text: 'Put on the protective cone (E-collar)', emoji: '🛡️' }, // TODO(review)
    ],
    aftercareTitle: 'Recovery checklist', // TODO(review)
    aftercare: [ // TODO(review)
      'A protective cone (E-collar) stops licking and chewing at the wound and stitches, which can cause infection or reopen the wound. Keep it on for as long as your vet advises.', // TODO(review)
      'Keep your cat indoors, warm, calm and quiet. Limit running and jumping while they heal.', // TODO(review)
      'Check the wound every day. Call your vet if redness or swelling gets worse, or you see discharge, bleeding or an opening.', // TODO(review)
      'Do not bathe your cat or put anything on the wound unless your vet tells you to.', // TODO(review)
      'Only give medicine your vet has prescribed — never human medicine.', // TODO(review)
      'Call your vet if your cat stops eating, keeps vomiting, struggles to pee, or seems very unwell.', // TODO(review)
    ], // TODO(review)
    resting: '{name} is resting after the procedure. Rest and quiet help recovery.',
    questions: [
      { id: 'q_litter_first', text: 'Does a female cat need to have kittens before being spayed?', answer: false,
        right: 'Correct — there is no benefit to having a litter first.',
        wrong: 'Actually, no — there is no benefit to having a litter first.' },
      { id: 'q_follow_vet', text: "Should you follow your vet's specific surgery and recovery instructions?", answer: true,
        right: 'Yes — every cat is different, so your vet\'s instructions come first.',
        wrong: 'Always yes — every cat is different, so your vet\'s instructions come first.' },
    ],
  },
  yes: 'Yes',
  no: 'No',
  // TODO(review): Chapter 5 UI labels for checklists and lesson paging
  checklistHint: 'Tap each step in order.',
  pageCounter: '{n} of {total}',
};

// -----------------------------------------------------------------------------
// CHAPTER 6 — OH NO! SOMETHING IS WRONG
// -----------------------------------------------------------------------------
export const CH6 = {
  intro: 'Sometimes cats get sick, even with great care. Knowing what to do can save a life.',
  scenarios: [
    {
      id: 'appetite',
      title: 'Loss of appetite',
      scene: '{name} is ignoring their food and is unusually quiet.',
      catBehavior: 'hesitating', bubble: 'alert', object: 'foodBowl', objectState: 'full',
      choices: [
        { id: 'humanMeds', text: 'Give some human medicine', correct: false,
          feedback: 'Never give human medicine to a cat. Many are toxic, even in small amounts.' },
        { id: 'callVet', text: 'Contact a vet promptly', correct: true,
          feedback: 'Right. Kittens can get worse quickly.' },
        { id: 'ignore', text: 'Wait a few days and see', correct: false,
          feedback: 'Waiting can be dangerous — kittens can get worse quickly.' },
      ],
      lesson: 'Kittens can deteriorate quickly. Severe weakness or any emergency sign needs immediate vet attention.',
    },
    {
      id: 'urinary',
      title: 'Trouble peeing',
      scene: '{name} keeps going to the litter tray, looks uncomfortable, and nothing comes out.',
      catBehavior: 'hesitating', bubble: 'alert', object: 'litterTray', objectState: 'clean',
      choices: [
        { id: 'tomorrow', text: 'Wait until tomorrow', correct: false,
          feedback: 'This cannot wait — a blockage can become life-threatening within hours.' },
        { id: 'changeLitter', text: 'Change the litter', correct: false,
          feedback: 'The litter is not the problem. Your cat may be unable to urinate.' },
        { id: 'emergency', text: 'Go to an emergency vet now', correct: true,
          feedback: 'Exactly — this is an emergency.' },
      ],
      lesson: 'A suspected urinary blockage can be life-threatening. Get emergency veterinary care immediately.',
    },
    {
      id: 'lily',
      title: 'Lily poisoning',
      scene: 'You find chewed lily leaves. {name} still seems totally normal.',
      catBehavior: 'idle', bubble: null, object: null, objectState: null,
      choices: [
        { id: 'waitSymptoms', text: 'Wait until symptoms appear', correct: false,
          feedback: 'By the time symptoms show, kidney damage may already be serious.' },
        { id: 'milk', text: 'Give milk', correct: false,
          feedback: 'Milk does not treat poisoning. Home remedies waste precious time.' },
        { id: 'emergency', text: 'Go to an emergency vet now', correct: true,
          feedback: 'Yes — act immediately, even if your cat seems fine.' },
      ],
      lesson: 'Lily exposure can cause life-threatening poisoning even before any symptoms appear. Take the plant (or a photo) with you.',
    },
  ],
  emergencyCard: {
    title: 'Go to a vet IMMEDIATELY if you see:',
    items: [
      { emoji: '😮‍💨', text: 'Difficulty breathing or open-mouth breathing' },
      { emoji: '🚽', text: 'Straining or unable to urinate' },
      { emoji: '⚡', text: 'Collapse or seizures' },
      { emoji: '☠️', text: 'Suspected poisoning' },
      { emoji: '🩹', text: 'Serious injury or a fall' },
      { emoji: '🩸', text: 'Severe bleeding' },
    ],
    adviceTitle: 'Call your vet for advice if you notice:',
    advice: ['Repeated vomiting or diarrhea', 'Unusual tiredness or hiding', 'Eating or drinking much more or less than usual'],
    never: 'Never give human medicine, untested home remedies, or delay urgent care.',
    disclaimer: 'These scenarios are educational simulations, not diagnostic tools. If in doubt, call a vet.',
  },
  // TODO(review): Chapter 6 button label to open global EmergencyModal
  openEmergencyHelp: 'Open Emergency help',
};

// -----------------------------------------------------------------------------
// CHAPTER 7 — READY TO ADOPT
// -----------------------------------------------------------------------------
export const CH7 = {
  intro: 'Make your promise to {name}. Tick each commitment.',
  checklist: [
    { id: 'food', text: 'I will provide appropriate food and fresh water every day.' },
    { id: 'litter', text: 'I will keep litter trays clean.' },
    { id: 'safe', text: 'I will provide a safe home.' },
    { id: 'play', text: 'I will provide daily play and enrichment.' },
    { id: 'vet', text: 'I will arrange veterinary care, vaccination and sterilization.' },
    { id: 'money', text: 'I understand the financial responsibilities of cat ownership.' },
    { id: 'respect', text: "I will respect my cat's boundaries and never physically punish them." },
    { id: 'travel', text: 'I will arrange suitable care when I travel.' },
    { id: 'shelter', text: 'I will contact the shelter if I can no longer care for my cat.' },
    { id: 'lifelong', text: 'I understand that adoption is a lifelong commitment.' },
  ],
  graduationTitle: 'Congratulations!',
  graduation:
    "Congratulations! You've completed your cat-care adventure. Your real journey as a responsible cat parent begins now.",
  completeBadge: 'Course complete',
  reviewGuide: 'Review Cat Care Guide',
  restart: 'Restart Game',
  notApproval:
    'Completing this game shows you took part in our cat-care learning. It is not official approval to adopt — the shelter will guide you through its adoption process.',
  // TODO(review): Chapter 7 checklist submit button label
  promiseButton: 'I promise',
  // TODO(review): Event thank-you message on graduation screen
  eventThanks: 'Thanks for learning with Cat Beach Penang',
};

// -----------------------------------------------------------------------------
// REFERENCE GUIDE (optional reading, searchable)
// -----------------------------------------------------------------------------
export const GUIDE = {
  title: 'Cat Care Guide',
  searchPlaceholder: 'Search the guide…',
  noResults: 'No matching sections.',
  sections: [
    { id: 'supplies', title: 'Essential supplies', emoji: '🛒', points: [
      'Complete, age-appropriate cat food; food and water bowls.',
      'Litter trays (one per cat plus one), suitable litter and a scoop.',
      'A bed and a safe hiding box.',
      'Interactive toys and a sturdy scratching post.',
      'A secure carrier for travel and vet visits.' ] },
    { id: 'safeHome', title: 'Preparing a safe home', emoji: '🏠', points: [
      'Secure windows, balconies and doors to prevent falls and escapes.',
      'Keep lilies and other toxic plants out of the home.',
      'Lock away human medicines, cleaning products and chemicals.',
      'Put away string, ribbon, hair ties and small swallowable items.' ] },
    { id: 'settling', title: 'Helping a new cat settle in', emoji: '🤫', points: [
      'Start with one quiet room containing everything your cat needs.',
      'Let your cat come to you — never force them out of hiding.',
      'Keep visitors and noise to a minimum at first.',
      'Watch eating, drinking and toileting, and call a vet if you are worried.' ] },
    { id: 'feeding', title: 'Feeding and hydration', emoji: '🥣', points: [
      'Feed a complete diet suited to your cat\'s life stage.',
      'Use the food\'s feeding guide and your vet\'s advice for portions.',
      'Needs depend on age, weight, health and the food used.',
      'Fresh water must always be available, even with wet food.',
      'Cats do not need cow\'s milk; avoid human leftovers.' ] },
    { id: 'litter', title: 'Litter hygiene', emoji: '🧹', points: [
      'Scoop at least once a day.',
      'Wash and refresh the whole tray regularly.',
      'Keep trays in quiet spots away from food and water.',
      'Straining with little or no urine can be an emergency.' ] },
    { id: 'play', title: 'Play and enrichment', emoji: '🪶', points: [
      'Play interactively every day in short sessions.',
      'Let your cat catch the toy at the end.',
      'Never use hands or feet as toys.',
      'Store strings and wand toys safely after play.',
      'Offer scratching posts, perches and hiding places.' ] },
    { id: 'grooming', title: 'Grooming and dental care', emoji: '🪮', points: [
      'Brush regularly — long-haired cats may need daily brushing.',
      'Check eyes, ears, teeth and claws during cuddles.',
      'Use only cat-specific toothpaste, never human toothpaste.',
      'Ask your vet about dental checks and nail trimming.' ] },
    { id: 'vaccination', title: 'Vaccination', emoji: '💉', points: [
      'Kittens need a course of core vaccinations, then boosters.',
      'Indoor cats need appropriate vaccination too.',
      'Follow your vet\'s schedule and keep your records.' ] },
    { id: 'parasites', title: 'Parasite prevention', emoji: '🐛', points: [
      'Regular deworming and flea prevention protect your cat and family.',
      'Use only products made for cats and recommended by your vet.',
      'Some dog flea products are highly toxic to cats.' ] },
    { id: 'sterilization', title: 'Sterilization and recovery', emoji: '🩹', points: [
      'Spaying/neutering prevents unwanted litters.',
      'A female cat does not need to have a litter first.',
      'Follow your vet\'s preparation and aftercare instructions exactly.',
      'Keep your cat calm and watch the wound; call your vet with any concerns.',
      'Use a protective cone (E-collar) as your vet advises to stop licking at the wound.' ] }, // TODO(review)
    { id: 'illness', title: 'Common signs of illness', emoji: '🤒', points: [
      'Changes in appetite, drinking or weight.',
      'Vomiting, diarrhea, or changes in urine or stool.',
      'Unusual tiredness, hiding or behavior changes.',
      'Cats often hide illness — any change is worth a call to your vet.' ] },
    { id: 'emergencies', title: 'Medical emergencies', emoji: '🚨', points: [
      'Difficulty or open-mouth breathing.',
      'Straining or unable to urinate.',
      'Collapse, seizures, severe bleeding, serious injury or falls.',
      'Suspected poisoning — even if your cat seems fine.',
      'Go to a vet immediately. Never give human medicine.' ] },
    { id: 'money', title: 'Financial responsibility', emoji: '💰', points: [
      'Budget for food, litter, vet visits, vaccines and parasite prevention.',
      'Keep emergency savings or consider pet insurance.' ] },
    { id: 'holidays', title: 'Holidays and pet sitting', emoji: '🧳', points: [
      'Arrange a trusted pet sitter or reputable cattery in advance.',
      'Leave clear care instructions and your vet\'s contact details.',
      'Boarding usually requires up-to-date vaccinations.' ] },
    { id: 'lost', title: 'Lost-cat prevention', emoji: '📍', points: [
      'Microchip your cat and keep your contact details up to date.',
      'Secure windows, balconies and doors.',
      'Keep a recent photo of your cat.' ] },
    { id: 'lifelong', title: 'Lifelong commitment and rehoming', emoji: '💞', points: [
      'Cats can live well into their teens — plan for their whole life.',
      'If you can no longer care for your cat, contact the shelter.',
      'Never abandon a cat.' ] },
  ],
};

// -----------------------------------------------------------------------------
// EMERGENCY MODAL (available from every screen)
// -----------------------------------------------------------------------------
export const EMERGENCY = {
  title: 'Emergency help',
  lead: 'If you think your cat is in danger, contact a vet immediately.',
  contactsTitle: 'Contacts',
  notConfigured: 'Contact details have not been set up yet. Call your regular vet or nearest 24-hour emergency vet.',
  // The modal also renders CH6.emergencyCard items, advice and the "never" line.
  // TODO(review): Penang vet clinic directory labels and notices
  clinicsTitle: 'Vet clinics in Penang',
  callAhead: 'Opening hours can change — always call before you go. None of these clinics is confirmed as open 24 hours.',
  lastChecked: 'Details last confirmed: {date}',
  notChecked: 'Clinic details have not been confirmed yet.',
  openLate: 'Open late',
  call: 'Call',
  directions: 'Directions',
  showLateOnly: 'Show clinics open late',
};

export const CREDITS = {
  music: null,
  developedBy: 'Developed by',
  studio: 'Bubbly Flow Studio',
  email: 'weishan@bubblyflowstudio.my',
  emailAriaLabel: 'Email Bubbly Flow Studio',
};

// TODO(review): Cat Beach Penang adoption event welcome splash copy
export const EVENT_COPY = {
  splashWelcome: 'Welcome to the Cat Beach Penang adoption event!',
  splashLead: 'Learn how to care for a cat by adopting a virtual kitten.',
  splashStart: 'Start',
};
