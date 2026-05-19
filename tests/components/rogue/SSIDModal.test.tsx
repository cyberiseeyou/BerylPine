import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SSIDModal from '@/components/rogue/SSIDModal';

test('renders modal fields and submits data', async () => {
  const onSubmit = jest.fn();
  const onClose = jest.fn();

  render(
    <SSIDModal 
      isOpen={true} 
      onClose={onClose} 
      onSubmit={onSubmit} 
      initialData={null} 
    />
  );

  expect(screen.getByText('Add New SSID')).toBeInTheDocument();
  
  fireEvent.change(screen.getByPlaceholderText('e.g. Free_Public_WiFi'), { target: { value: 'Honeypot' } });
  fireEvent.change(screen.getByLabelText('Encryption'), { target: { value: 'OPEN' } });
  
  fireEvent.click(screen.getByText('Create SSID'));

  await waitFor(() => {
    expect(onSubmit).toHaveBeenCalled();
  });
  
  expect(onSubmit.mock.calls[0][0]).toEqual(expect.objectContaining({
    ssid: 'Honeypot',
    encryption: 'OPEN'
  }));
});

test('shows password field when WPA2 is selected', async () => {
  render(
    <SSIDModal 
      isOpen={true} 
      onClose={() => {}} 
      onSubmit={() => {}} 
      initialData={null} 
    />
  );

  fireEvent.change(screen.getByLabelText('Encryption'), { target: { value: 'WPA2' } });
  
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
});
