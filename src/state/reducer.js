// Pure reducer and action definitions for My First Cat
// Conforms to docs/ARCHITECTURE.md §2

export const initialState = {
  version: 1,
  catName: '',
  chapter: 1,              // 1–7, or 8 = finished screen
  step: 0,                 // sub-step inside the current chapter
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
};

export const ACTIONS = {
  SET_NAME: 'SET_NAME',
  GO_TO_CHAPTER: 'GO_TO_CHAPTER',
  NEXT_STEP: 'NEXT_STEP',
  SET_STEP: 'SET_STEP',
  COMPLETE_CHAPTER: 'COMPLETE_CHAPTER',
  TOGGLE_SHOP_ITEM: 'TOGGLE_SHOP_ITEM',
  SHOP_PASSED: 'SHOP_PASSED',
  PLACE_ITEM: 'PLACE_ITEM',
  FIND_DANGER: 'FIND_DANGER',
  SET_SETTLED: 'SET_SETTLED',
  SET_OBJECT: 'SET_OBJECT',
  COMPLETE_TASK: 'COMPLETE_TASK',
  RECORD_QUIZ: 'RECORD_QUIZ',
  TOGGLE_CHECKLIST: 'TOGGLE_CHECKLIST',
  FINISH_GAME: 'FINISH_GAME',
  TOGGLE_SOUND: 'TOGGLE_SOUND',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  RESET: 'RESET',
};

export function gameReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_NAME:
      return {
        ...state,
        catName: typeof action.payload === 'string' ? action.payload : state.catName,
      };

    case ACTIONS.GO_TO_CHAPTER: {
      const chapter = Number(action.payload);
      if (chapter < 1 || chapter > 8) return state;
      return {
        ...state,
        chapter,
        step: 0,
        completed: chapter === 8 ? true : state.completed,
      };
    }

    case ACTIONS.NEXT_STEP:
      return {
        ...state,
        step: state.step + 1,
      };

    case ACTIONS.SET_STEP:
      return {
        ...state,
        step: Math.max(0, Number(action.payload) || 0),
      };

    case ACTIONS.COMPLETE_CHAPTER: {
      const n = Number(action.payload);
      const nextChapters = state.completedChapters.includes(n)
        ? state.completedChapters
        : [...state.completedChapters, n].sort((a, b) => a - b);
      const nextChapter = Math.min(8, Math.max(state.chapter, n + 1));
      return {
        ...state,
        completedChapters: nextChapters,
        chapter: nextChapter,
        step: 0,
        completed: nextChapter === 8 ? true : state.completed,
      };
    }

    case ACTIONS.TOGGLE_SHOP_ITEM: {
      const id = action.payload;
      const exists = state.shop.selected.includes(id);
      const selected = exists
        ? state.shop.selected.filter((item) => item !== id)
        : [...state.shop.selected, id];
      return {
        ...state,
        shop: { ...state.shop, selected },
      };
    }

    case ACTIONS.SHOP_PASSED:
      return {
        ...state,
        shop: { ...state.shop, passed: true },
      };

    case ACTIONS.PLACE_ITEM: {
      const { itemId, zoneId } = action.payload || {};
      if (!itemId) return state;
      return {
        ...state,
        home: {
          ...state.home,
          placements: {
            ...state.home.placements,
            [itemId]: zoneId,
          },
        },
      };
    }

    case ACTIONS.FIND_DANGER: {
      const dangerId = action.payload;
      if (!dangerId || state.home.dangersFound.includes(dangerId)) return state;
      return {
        ...state,
        home: {
          ...state.home,
          dangersFound: [...state.home.dangersFound, dangerId],
        },
      };
    }

    case ACTIONS.SET_SETTLED:
      return {
        ...state,
        home: {
          ...state.home,
          settled: action.payload !== undefined ? Boolean(action.payload) : true,
        },
      };

    case ACTIONS.SET_OBJECT: {
      const { objectId, status } = action.payload || {};
      if (!objectId || !(objectId in state.objects)) return state;
      return {
        ...state,
        objects: {
          ...state.objects,
          [objectId]: status,
        },
      };
    }

    case ACTIONS.COMPLETE_TASK: {
      const task = action.payload;
      if (!task || !(task in state.daily)) return state;
      return {
        ...state,
        daily: {
          ...state.daily,
          [task]: true,
        },
      };
    }

    case ACTIONS.RECORD_QUIZ: {
      const { questionId, correct } = action.payload || {};
      if (!questionId) return state;
      // Strict rule: RECORD_QUIZ must keep only the FIRST attempt per question id
      if (state.quiz[questionId] !== undefined) {
        return state;
      }
      return {
        ...state,
        quiz: {
          ...state.quiz,
          [questionId]: {
            firstTryCorrect: Boolean(correct),
          },
        },
      };
    }

    case ACTIONS.TOGGLE_CHECKLIST: {
      const id = action.payload;
      if (!id) return state;
      const exists = state.checklist.includes(id);
      const checklist = exists
        ? state.checklist.filter((item) => item !== id)
        : [...state.checklist, id];
      return {
        ...state,
        checklist,
      };
    }

    case ACTIONS.FINISH_GAME: {
      const nextChapters = state.completedChapters.includes(7)
        ? state.completedChapters
        : [...state.completedChapters, 7].sort((a, b) => a - b);
      return {
        ...state,
        completedChapters: nextChapters,
        chapter: 8,
        step: 0,
        completed: true,
      };
    }

    case ACTIONS.TOGGLE_SOUND:
      return {
        ...state,
        soundOn: !state.soundOn,
      };

    case ACTIONS.TOGGLE_MUSIC:
      return {
        ...state,
        musicOn: !state.musicOn,
      };

    case ACTIONS.RESET:
      return JSON.parse(JSON.stringify(initialState));

    default:
      return state;
  }
}
