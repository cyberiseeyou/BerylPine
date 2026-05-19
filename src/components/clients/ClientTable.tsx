import React from 'react';
import { FiWifi, FiSlash, FiZap } from 'react-icons/fi';

type Client = {
  hostname: string;
  ip: string;
  mac: string;
  os?: string | null;
};

type Props = {
  clients: Client[];
  onDetect: (ip: string) => void;
  onBlock: (mac: string) => void;
  onDeauth: (ip: string) => void;
};

export default function ClientTable({ clients, onDetect, onBlock, onDeauth }: Props) {
  return (
    <table className="min-w-full bg-gray-800 text-gray-100 rounded" data-testid="client-table">
      <thead>
        <tr className="border-b border-gray-700">
          <th className="p-2">Hostname</th>
          <th className="p-2">IP</th>
          <th className="p-2">MAC</th>
          <th className="p-2">OS</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {clients.map(c => (
          <tr key={c.ip} className="border-b border-gray-700">
            <td className="p-2">{c.hostname}</td>
            <td className="p-2">{c.ip}</td>
            <td className="p-2">{c.mac}</td>
            <td className="p-2">{c.os ?? '—'}</td>
            <td className="p-2 space-x-2">
              <button onClick={() => onDetect(c.ip)} className="p-1 text-blue-400"><FiWifi title="Detect OS" /></button>
              <button onClick={() => onBlock(c.mac)} className="p-1 text-red-400"><FiSlash title="Block" /></button>
              <button onClick={() => onDeauth(c.ip)} className="p-1 text-yellow-400"><FiZap title="Deauth" /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
