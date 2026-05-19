import React, { useEffect, useState } from 'react';
import Widget from '@/components/dashboard/Widget';
import { apiFetch } from '@/lib/api';

interface ClientInfo {
  total: number;
  online: number;
  offline: number;
}

export default function ClientSummary() {
  const [info, setInfo] = useState<ClientInfo | null>(null);
  useEffect(() => {
    apiFetch('/api/clients/summary').then(setInfo).catch(() => setInfo(null));
  }, []);
  return (
    <Widget title="Clients Summary">
      {info ? (
        <ul>
          <li>Total: {info.total}</li>
          <li>Online: {info.online}</li>
          <li>Offline: {info.offline}</li>
        </ul>
      ) : (
        <p>Loading…</p>
      )}
    </Widget>
  );
}
