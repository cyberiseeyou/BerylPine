'use client';
import React from 'react';
import { FiEdit, FiTrash2, FiActivity } from 'react-icons/fi';

type SSID = {
  id: string;
  ssid: string;
  encryption: 'OPEN' | 'WPA2';
  status: 'active' | 'inactive';
  clients: number;
};

type Props = {
  ssid: SSID;
  onToggle: (id: string) => void;
  onEdit: (ssid: SSID) => void;
  onDelete: (id: string) => void;
};

export default function SSIDCard({ ssid, onToggle, onEdit, onDelete }: Props) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md border border-gray-700 text-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-yellow-500">{ssid.ssid}</h3>
          <p className="text-sm text-gray-400">{ssid.encryption}</p>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold ${ssid.status === 'active' ? 'bg-green-900 text-green-300' : 'bg-gray-700 text-gray-400'}`}>
          {ssid.status.toUpperCase()}
        </div>
      </div>
      
      <div className="flex items-center gap-2 mb-6">
        <FiActivity className="text-blue-400" />
        <span className="text-sm">{ssid.clients} Clients connected</span>
      </div>

      <div className="flex justify-between border-t border-gray-700 pt-4">
        <button 
          onClick={() => onToggle(ssid.id)}
          className={`px-3 py-1 rounded text-sm font-medium ${ssid.status === 'active' ? 'bg-red-900 text-red-200' : 'bg-green-900 text-green-200'}`}
        >
          {ssid.status === 'active' ? 'Stop' : 'Start'}
        </button>
        <div className="flex gap-2">
          <button onClick={() => onEdit(ssid)} className="p-2 hover:bg-gray-700 rounded text-blue-400" title="Edit">
            <FiEdit />
          </button>
          <button onClick={() => onDelete(ssid.id)} className="p-2 hover:bg-gray-700 rounded text-red-400" title="Delete">
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
}
