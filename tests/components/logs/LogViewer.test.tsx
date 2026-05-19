import { render, screen, fireEvent } from '@testing-library/react';
import LogViewer from '@/components/logs/LogViewer';

test('renders log viewer and handles clear', () => {
  render(<LogViewer />);
  
  expect(screen.getByPlaceholderText('Filter logs...')).toBeInTheDocument();
  
  // Initially empty or waiting
  expect(screen.getByText('Waiting for logs...')).toBeInTheDocument();
  
  const clearButton = screen.getByTitle('Clear');
  fireEvent.click(clearButton);
  
  expect(screen.getByText('Waiting for logs...')).toBeInTheDocument();
});
