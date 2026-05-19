import React, { useEffect, useState } from 'react';
import Widget from '@/components/dashboard/Widget';
import { apiFetch } from '@/lib/api';

interface AttackInfo {
  id: string;
  type: string;
  target: string;
}

export default function ActiveAttacks() {
  const [attacks, setAttacks] = useState<AttackInfo[]>([]);
  useEffect(() => {
    apiFetch('/api/attacks/active').then(setAttacks).catch(() => setAttacks([]));
  }, []);
  return (
    <Widget title="Active Attacks">
      {attacks.length ? (
        <ul>
          {attacks.map(a => (
            <li key={a.id}>{a.type} on {a.target}</li>
          ))}
        </ul>
      ) : (
        <p>No active attacks.</p>
      )}
    </Widget>
  );
}
