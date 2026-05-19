import { render, screen, fireEvent } from '@testing-library/react';
import SSIDCard from '@/components/rogue/SSIDCard';

const mockSsid: any = {
  id: '1',
  ssid: 'Free_WiFi',
  encryption: 'OPEN',
  status: 'inactive',
  clients: 0
};

test('renders SSID details and handles toggle', () => {
  const onToggle = jest.fn();
  const onEdit = jest.fn();
  const onDelete = jest.fn();

  render(
    <SSIDCard 
      ssid={mockSsid} 
      onToggle={onToggle} 
      onEdit={onEdit} 
      onDelete={onDelete} 
    />
  );

  expect(screen.getByText('Free_WiFi')).toBeInTheDocument();
  expect(screen.getByText('INACTIVE')).toBeInTheDocument();

  const startButton = screen.getByText('Start');
  fireEvent.click(startButton);
  expect(onToggle).toHaveBeenCalledWith('1');
});

test('handles edit and delete callbacks', () => {
  const onToggle = jest.fn();
  const onEdit = jest.fn();
  const onDelete = jest.fn();

  render(
    <SSIDCard 
      ssid={mockSsid} 
      onToggle={onToggle} 
      onEdit={onEdit} 
      onDelete={onDelete} 
    />
  );

  fireEvent.click(screen.getByTitle('Edit'));
  expect(onEdit).toHaveBeenCalledWith(mockSsid);

  fireEvent.click(screen.getByTitle('Delete'));
  expect(onDelete).toHaveBeenCalledWith('1');
});
