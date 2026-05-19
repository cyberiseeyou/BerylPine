'use client';
import React, { useEffect, useState } from 'react';
import ClientTable from '@/components/clients/ClientTable';
import { apiFetch } from '@/lib/api';
import { useUi } from '@/context/uiContext';

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const { dispatch } = useUi();

  useEffect(() => {
    apiFetch('/api/recon/wifi').then(data => setClients(data?.clients ?? [])).catch(() => setClients([]));
  }, []);

  const handleDetect = async (ip: string) => {
    const res = await apiFetch('/api/recon/os-detect', {
      method: 'POST',
      body: JSON.stringify({ ip }),
    });
    setClients(prev => prev.map(c => (c.ip === ip ? { ...c, os: res.os } : c)));
    dispatch({ type: 'SELECT_CLIENT', payload: ip });
  };

  const handleBlock = async (mac: string) => {
    await apiFetch('/api/rogue/filter', {
      method: 'POST',
      body: JSON.stringify({ mac, action: 'block' }),
    });
  };

  const handleDeauth = (ip: string) => {
    window.location.href = `/attacks/deauth?target=${ip}`;
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4 text-gray-100">Connected Clients</h2>
      <ClientTable
        clients={clients}
        onDetect={handleDetect}
        onBlock={handleBlock}
        onDeauth={handleDeauth}
      />
    </div>
  );
}
