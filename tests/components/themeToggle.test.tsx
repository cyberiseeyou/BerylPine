import { render, screen, fireEvent } from '@testing-library/react';
import ThemeToggle from '@/components/theme/ThemeToggle';
import { UiProvider } from '@/context/uiContext';

test('toggles theme on click', () => {
  render(
    <UiProvider>
      <ThemeToggle />
    </UiProvider>
  );
  const button = screen.getByRole('button');
  fireEvent.click(button);
  expect(localStorage.getItem('theme')).toBe('dark');
});
