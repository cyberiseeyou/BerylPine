'use client';
import React, { useState, useEffect } from 'react';
import { FiPlus } from 'react-icons/fi';
import SSIDCard from '@/components/rogue/SSIDCard';
import SSIDModal from '@/components/rogue/SSIDModal';
import { apiFetch } from '@/lib/api';

type SSID = {
  id: string;
  ssid: string;
  encryption: 'OPEN' | 'WPA2';
  status: 'active' | 'inactive';
  clients: number;
};

export default function RoguePage() {
  const [ssids, setSsids] = useState<SSID[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSsid, setEditingSsid] = useState<SSID | null>(null);

  useEffect(() => {
    fetchSSIDs();
  }, []);

  const fetchSSIDs = async () => {
    try {
      // Note: In a real app, this would be apiFetch('/api/rogue/ssid')
      // For now, we mock some data if the fetch fails
      const data = await apiFetch('/api/wifi/pool').catch(() => ({ ssids: [] }));
      
      // Transform mock pool into SSID objects for the UI
      const pool = data.ssids || [];
      const transformed: SSID[] = pool.map((s: string, i: number) => ({
        id: `ssid-${i}`,
        ssid: s,
        encryption: 'OPEN',
        status: i === 0 ? 'active' : 'inactive',
        clients: i === 0 ? 3 : 0
      }));
      setSsids(transformed);
    } catch (e) {
      setSsids([]);
    }
  };

  const handleToggle = async (id: string) => {
    setSsids(prev => prev.map(s => 
      s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s
    ));
  };

  const handleEdit = (ssid: SSID) => {
    setEditingSsid(ssid);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this SSID?')) {
      setSsids(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleAdd = () => {
    setEditingSsid(null);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (data: any) => {
    if (editingSsid) {
      setSsids(prev => prev.map(s => s.id === editingSsid.id ? { ...s, ...data } : s));
    } else {
      const newSsid: SSID = {
        id: `ssid-${Date.now()}`,
        ssid: data.ssid,
        encryption: data.encryption,
        status: 'inactive',
        clients: 0
      };
      setSsids(prev => [...prev, newSsid]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-100">Rogue Access Points</h2>
          <p className="text-gray-400">Manage and deploy your honeypot SSIDs</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold transition-colors"
        >
          <FiPlus /> Add SSID
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ssids.map(s => (
          <SSIDCard 
            key={s.id} 
            ssid={s} 
            onToggle={handleToggle} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        ))}
        {ssids.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-700 rounded-xl text-gray-500">
            No SSIDs configured. Click &quot;Add SSID&quot; to get started.
          </div>
        )}
      </div>

      <SSIDModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleModalSubmit}
        initialData={editingSsid ? { ssid: editingSsid.ssid, encryption: editingSsid.encryption } : null}
      />
    </div>
  );
}