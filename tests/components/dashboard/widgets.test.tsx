import { render, screen } from '@testing-library/react';
import DashboardPage from '@/app/dashboard/page';
import { UiProvider } from '@/context/uiContext';

test('renders four default widgets', () => {
  render(
    <UiProvider>
      <DashboardPage />
    </UiProvider>
  );
  const widgets = screen.getAllByTestId('dashboard-widget');
  expect(widgets).toHaveLength(4);
});
