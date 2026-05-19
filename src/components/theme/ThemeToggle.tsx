'use client';
import { useUi } from '@/context/uiContext';
import { useEffect } from 'react';

export default function ThemeToggle() {
  const { state, dispatch } = useUi();
  const { theme } = state;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch({ type: 'SET_THEME', payload: newTheme });
    localStorage.setItem('theme', newTheme);
  };

  return (
    <button onClick={toggle} aria-label="Toggle theme">
      {theme === 'light' ? '🌞' : '🌜'}
    </button>
  );
}
