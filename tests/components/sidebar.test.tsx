import { render, screen } from '@testing-library/react';
import Sidebar from '@/components/sidebar/Sidebar';
import { UiProvider } from '@/context/uiContext';

test('renders navigation items', () => {
  render(
    <UiProvider>
      <Sidebar />
    </UiProvider>
  );
  expect(screen.getByRole('link', { name: /Dashboard/i })).toBeInTheDocument();
});
