import { render, screen, waitFor } from '@testing-library/react';
import ClientsPage from '@/app/clients/page';
import { UiProvider } from '@/context/uiContext';
import { apiFetch } from '@/lib/api';

jest.mock('@/lib/api', () => ({
  apiFetch: jest.fn()
}));

(apiFetch as jest.Mock).mockResolvedValue({
  clients: [{ hostname: 'test', ip: '1.2.3.4', mac: 'AA:BB', os: null }]
});

test('renders client table after fetch', async () => {
  render(
    <UiProvider>
      <ClientsPage />
    </UiProvider>
  );
  await waitFor(() => expect(screen.getByText('test')).toBeInTheDocument());
});
