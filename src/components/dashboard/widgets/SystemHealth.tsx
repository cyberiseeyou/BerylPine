import React, { useEffect, useState } from 'react';
import Widget from '@/components/dashboard/Widget';
import { apiFetch } from '@/lib/api';

interface SystemInfo {
  uptime: string;
  cpu: string;
  ram: string;
  storage: string;
}

export default function SystemHealth() {
  const [info, setInfo] = useState<SystemInfo | null>(null);
  useEffect(() => {
    apiFetch('/api/system/status').then(setInfo).catch(() => setInfo(null));
  }, []);
  return (
    <Widget title="System Health">
      {info ? (
        <ul className="list-disc pl-5">
          <li>Uptime: {info.uptime}</li>
          <li>CPU: {info.cpu}%</li>
          <li>RAM: {info.ram}%</li>
          <li>Storage: {info.storage}%</li>
        </ul>
      ) : (
        <p>Loading…</p>
      )}
    </Widget>
  );
}
