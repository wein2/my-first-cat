import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import { gameReducer, ACTIONS } from './reducer.js';
import { loadState, saveState, clearState } from './storage.js';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, null, loadState);
  const saveTimeoutRef = useRef(null);
  const latestStateRef = useRef(state);
  latestStateRef.current = state;

  // Debounced auto-save on state change (300ms)
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      saveTimeoutRef.current = null;
      saveState(state);
    }, 300);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [state]);

  // Flush any pending debounced save immediately on page reload/close
  useEffect(() => {
    const flushPendingSave = () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = null;
        saveState(latestStateRef.current);
      }
    };
    window.addEventListener('beforeunload', flushPendingSave);
    window.addEventListener('pagehide', flushPendingSave);
    return () => {
      window.removeEventListener('beforeunload', flushPendingSave);
      window.removeEventListener('pagehide', flushPendingSave);
    };
  }, []);

  const resetGame = () => {
    clearState();
    dispatch({ type: ACTIONS.RESET });
  };

  const value = {
    state,
    dispatch,
    actions: ACTIONS,
    resetGame,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
