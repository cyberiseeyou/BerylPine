'use client';
import React, { useEffect, useState, useRef } from 'react';
import { FiTrash2, FiDownload, FiPause, FiPlay } from 'react-icons/fi';

export default function LogViewer() {
  const [logs, setLogs] = useState<string[]>([]);
  const [filter, setFilter] = useState('');
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;

    // In a real environment, we'd use:
    // const eventSource = new EventSource('/api/run/logs/stream');
    // eventSource.onmessage = (e) => {
    //   setLogs(prev => [...prev, e.data].slice(-1000));
    // };
    // return () => eventSource.close();

    // Mocking real-time logs for demonstration
    const interval = setInterval(() => {
      const mockLogs = [
        `[${new Date().toLocaleTimeString()}] hostapd: sta 00:11:22:33:44:55 associated`,
        `[${new Date().toLocaleTimeString()}] dnsmasq-dhcp: DHCPACK(br-lan) 192.168.8.145 00:11:22:33:44:55 android-device`,
        `[${new Date().toLocaleTimeString()}] aireplay-ng: Sending 64 deauths to target...`,
      ];
      const randomLog = mockLogs[Math.floor(Math.random() * mockLogs.length)];
      setLogs(prev => [...prev, randomLog].slice(-500));
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const filteredLogs = logs.filter(line => 
    line.toLowerCase().includes(filter.toLowerCase())
  );

  const clearLogs = () => setLogs([]);

  const downloadLogs = () => {
    const blob = new Blob([logs.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pineapple-logs.txt';
    a.click();
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden flex flex-col h-[calc(100vh-12rem)]">
      <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-900">
        <div className="flex gap-4 flex-1">
          <input 
            type="text"
            placeholder="Filter logs..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded px-3 py-1 text-sm text-gray-200 focus:ring-1 focus:ring-yellow-500 outline-none w-64"
          />
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsPaused(!isPaused)} 
            className={`p-2 rounded hover:bg-gray-700 ${isPaused ? 'text-yellow-500' : 'text-gray-400'}`}
            title={isPaused ? "Resume" : "Pause"}
          >
            {isPaused ? <FiPlay /> : <FiPause />}
          </button>
          <button onClick={downloadLogs} className="p-2 rounded hover:bg-gray-700 text-blue-400" title="Download">
            <FiDownload />
          </button>
          <button onClick={clearLogs} className="p-2 rounded hover:bg-gray-700 text-red-400" title="Clear">
            <FiTrash2 />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
      >
        {filteredLogs.map((log, i) => (
          <div key={i} className="py-0.5 border-b border-gray-750 text-gray-300">
            <span className="text-gray-500 mr-2">{i + 1}</span>
            {log}
          </div>
        ))}
        {filteredLogs.length === 0 && (
          <div className="text-gray-600 text-center py-10 italic">
            Waiting for logs...
          </div>
        )}
      </div>
    </div>
  );
}