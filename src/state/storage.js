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
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return JSON.parse(JSON.stringify(initialState));
    }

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
  } catch {
    return JSON.parse(JSON.stringify(initialState));
  }
}

/**
 * Saves state directly to localStorage.
 */
export function saveState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (e.g. sandboxed iframe) — run normally without saving
  }
}

/**
 * Clears saved game state from localStorage.
 */
export function clearState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable (e.g. sandboxed iframe) — ignore silently
  }
}
