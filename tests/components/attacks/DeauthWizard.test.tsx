import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import DeauthWizard from '@/components/attacks/DeauthWizard';

test('progresses through steps and submits', async () => {
  const onSubmit = jest.fn();
  render(<DeauthWizard onSubmit={onSubmit} />);

  // Step 1
  expect(screen.getByText('Step 1: Select Target')).toBeInTheDocument();
  fireEvent.change(screen.getByPlaceholderText('e.g. 192.168.1.50'), { target: { value: '10.0.0.1' } });
  fireEvent.click(screen.getByText('Next'));

  // Step 2
  expect(screen.getByText('Step 2: Attack Intensity')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Number of Packets'), { target: { value: '50' } });
  fireEvent.click(screen.getByText('Launch Attack'));

  await waitFor(() => {
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
      target: '10.0.0.1',
      packets: '50'
    }));
  });
});
