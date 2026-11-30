// LocalStorage persistence with corruption recovery and versioning
// Conforms to docs/ARCHITECTURE.md §2

import { initialState } from './reducer.js';

export const STORAGE_KEY = 'myFirstCat.save';

/**
 * Safely loads state from localStorage.
 * If JSON parsing fails, version mismatches, or chapter is not 1–8,
 * discards saved data and returns initialState.
 * Merges loaded data over initialState so missing fields get defaults.
 */
export function loadState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return JSON.parse(JSON.stringify(initialState));
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return JSON.parse(JSON.stringify(initialState));
    }

    const parsed = JSON.parse(raw);

    // Validate version and chapter bounds
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.version !== 1 ||
      typeof parsed.chapter !== 'number' ||
      parsed.chapter < 1 ||
      parsed.chapter > 8
    ) {
      console.warn('Invalid or corrupted save state detected. Reverting to initial state.');
      return JSON.parse(JSON.stringify(initialState));
    }

    // Merge loaded data over initialState
    return {
      ...initialState,
      ...parsed,
      shop: {
        ...initialState.shop,
        ...(parsed.shop || {}),
        selected: Array.isArray(parsed.shop?.selected) ? parsed.shop.selected : [],
      },
      home: {
        ...initialState.home,
        ...(parsed.home || {}),
        placements: { ...(parsed.home?.placements || {}) },
        dangersFound: Array.isArray(parsed.home?.dangersFound) ? parsed.home.dangersFound : [],
      },
      daily: {
        ...initialState.daily,
        ...(parsed.daily || {}),
      },
      objects: {
        ...initialState.objects,
        ...(parsed.objects || {}),
      },
      quiz: {
        ...(parsed.quiz || {}),
      },
      completedChapters: Array.isArray(parsed.completedChapters)
        ? parsed.completedChapters
        : [],
      checklist: Array.isArray(parsed.checklist) ? parsed.checklist : [],
      soundOn: typeof parsed.soundOn === 'boolean' ? parsed.soundOn : initialState.soundOn,
      musicOn: typeof parsed.musicOn === 'boolean' ? parsed.musicOn : initialState.musicOn,
    };
  } catch (err) {
    console.warn('Failed to parse saved game state. Reverting to initial state.', err);
    return JSON.parse(JSON.stringify(initialState));
  }
}

/**
 * Saves state directly to localStorage.
 */
export function saveState(state) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save game state to localStorage:', err);
  }
}

/**
 * Clears saved game state from localStorage.
 */
export function clearState() {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear game state from localStorage:', err);
  }
}
