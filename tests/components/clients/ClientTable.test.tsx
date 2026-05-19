import { render, screen, fireEvent } from '@testing-library/react';
import ClientTable from '@/components/clients/ClientTable';

const mockClients = [
  { hostname: 'target-pc', ip: '192.168.1.50', mac: '00:11:22:33:44:55', os: 'Windows 10' }
];

test('renders rows and handles callbacks', () => {
  const onDetect = jest.fn();
  const onBlock = jest.fn();
  const onDeauth = jest.fn();

  render(
    <ClientTable
      clients={mockClients}
      onDetect={onDetect}
      onBlock={onBlock}
      onDeauth={onDeauth}
    />
  );

  expect(screen.getByText('target-pc')).toBeInTheDocument();
  expect(screen.getByText('192.168.1.50')).toBeInTheDocument();

  fireEvent.click(screen.getByTitle('Detect OS'));
  expect(onDetect).toHaveBeenCalledWith('192.168.1.50');

  fireEvent.click(screen.getByTitle('Block'));
  expect(onBlock).toHaveBeenCalledWith('00:11:22:33:44:55');

  fireEvent.click(screen.getByTitle('Deauth'));
  expect(onDeauth).toHaveBeenCalledWith('192.168.1.50');
});
