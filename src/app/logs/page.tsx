import React from 'react';
import LogViewer from '@/components/logs/LogViewer';

export default function LogsPage() {
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-100">System Logs</h2>
        <p className="text-gray-400">Real-time monitoring of router processes and attack status</p>
      </div>
      <LogViewer />
    </div>
  );
}
