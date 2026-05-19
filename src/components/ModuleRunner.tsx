'use client';
import React, { useState } from 'react';
import { apiFetch } from '@/lib/api';
import { FiPlay, FiTerminal } from 'react-icons/fi';

interface ModuleRunnerProps {
  moduleName: string;
  description: string;
  defaultCommand: string;
  requiresTarget?: string;
}

export default function ModuleRunner({ moduleName, description, defaultCommand, requiresTarget }: ModuleRunnerProps) {
  const [command, setCommand] = useState(defaultCommand);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleRun = async () => {
    setLoading(true);
    setStatus('idle');
    setOutput('Executing...');
    try {
      const res = await apiFetch('/api/run', {
        method: 'POST',
        body: JSON.stringify({ command }),
      });
      setOutput(res.stdout || res.stderr || 'Success (no output)');
      setStatus('success');
    } catch (err: any) {
      setOutput(err.message || 'Error occurred during execution');
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-bold text-yellow-500">{moduleName}</h3>
          <p className="text-sm text-gray-400">{description}</p>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Command</label>
        <div className="flex gap-2">
          <input 
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm font-mono text-gray-300 focus:ring-1 focus:ring-yellow-500 outline-none"
          />
          <button 
            onClick={handleRun}
            disabled={loading}
            className={`flex items-center gap-2 px-4 py-2 rounded font-bold transition-colors ${
              loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-yellow-600 hover:bg-yellow-500 text-white'
            }`}
          >
            <FiPlay /> {loading ? 'Running...' : 'Run'}
          </button>
        </div>
      </div>

      {output && (
        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500 uppercase mb-1">
            <FiTerminal /> Output
          </div>
          <pre className={`p-3 rounded text-xs overflow-x-auto font-mono max-h-60 ${
            status === 'error' ? 'bg-red-950 text-red-200 border border-red-900' : 'bg-black text-green-400'
          }`}>
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
