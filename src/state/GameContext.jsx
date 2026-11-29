import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import { gameReducer, ACTIONS } from './reducer.js';
import { loadState, saveState, clearState } from './storage.js';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, null, loadState);
  const saveTimeoutRef = useRef(null);

  // Debounced auto-save on state change (300ms)
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      saveState(state);
    }, 300);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [state]);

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
