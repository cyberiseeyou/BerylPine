import React, { useEffect, useState } from 'react';
import Widget from '@/components/dashboard/Widget';
import { apiFetch } from '@/lib/api';

export default function LogTail() {
  const [logs, setLogs] = useState<string[]>([]);
  useEffect(() => {
    const fetchLogs = async () => {
      const data = await apiFetch('/api/run/logs');
      setLogs(data?.lines ?? []);
    };
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
    <Widget title="Log Tail">
      <pre className="max-h-40 overflow-y-auto text-xs bg-gray-900 p-2 rounded">{logs.slice(-10).join('\n')}</pre>
    </Widget>
  );
}
