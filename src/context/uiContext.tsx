'use client';
import React, { createContext, useContext, useReducer, ReactNode } from 'react';

type Theme = 'light' | 'dark';
interface UiState {
  theme: Theme;
  selectedClient: string | null;
  activeAttacks: string[];
}
type UiAction =
  | { type: 'SET_THEME'; payload: Theme }
  | { type: 'SELECT_CLIENT'; payload: string | null }
  | { type: 'ADD_ATTACK'; payload: string }
  | { type: 'REMOVE_ATTACK'; payload: string };

const UiContext = createContext<{ state: UiState; dispatch: React.Dispatch<UiAction> } | undefined>(undefined);

const initialState: UiState = { theme: 'light', selectedClient: null, activeAttacks: [] };

function reducer(state: UiState, action: UiAction): UiState {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SELECT_CLIENT':
      return { ...state, selectedClient: action.payload };
    case 'ADD_ATTACK':
      return { ...state, activeAttacks: [...state.activeAttacks, action.payload] };
    case 'REMOVE_ATTACK':
      return { ...state, activeAttacks: state.activeAttacks.filter(a => a !== action.payload) };
    default:
      return state;
  }
}

export const UiProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <UiContext.Provider value={{ state, dispatch }}>{children}</UiContext.Provider>;
};

export const useUi = () => {
  const context = useContext(UiContext);
  if (!context) throw new Error('useUi must be used within UiProvider');
  return context;
};
