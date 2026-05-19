import { render, screen, fireEvent } from '@testing-library/react';
import SettingsPage from '@/app/settings/page';

test('renders settings page with all tabs', () => {
  render(<SettingsPage />);
  
  expect(screen.getByText('Network')).toBeInTheDocument();
  expect(screen.getByText('Storage')).toBeInTheDocument();
  expect(screen.getByText('Tools')).toBeInTheDocument();
  expect(screen.getByText('Security')).toBeInTheDocument();
  expect(screen.getByText('Advanced')).toBeInTheDocument();
});

test('switches tabs and shows content', () => {
  render(<SettingsPage />);
  
  // Storage tab
  fireEvent.click(screen.getByText('Storage'));
  expect(screen.getByText(/Storage settings are managed via setup.sh/i)).toBeInTheDocument();
  
  // Security tab
  fireEvent.click(screen.getByText('Security'));
  expect(screen.getByText(/Configuration for security coming soon/i)).toBeInTheDocument();
});
