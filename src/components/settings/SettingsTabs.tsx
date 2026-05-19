'use client';
import React, { useState } from 'react';
import { FiGlobe, FiHardDrive, FiTool, FiShield, FiSliders } from 'react-icons/fi';

const tabs = [
  { id: 'network', name: 'Network', icon: <FiGlobe /> },
  { id: 'storage', name: 'Storage', icon: <FiHardDrive /> },
  { id: 'tools', name: 'Tools', icon: <FiTool /> },
  { id: 'security', name: 'Security', icon: <FiShield /> },
  { id: 'advanced', name: 'Advanced', icon: <FiSliders /> },
];

export default function SettingsTabs() {
  const [activeTab, setActiveTab] = useState('network');

  const renderContent = () => {
    switch (activeTab) {
      case 'network':
        return (
          <div className="space-y-4">
            <h4 className="text-lg font-medium border-b border-gray-700 pb-2">Network Configuration</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Hostname</label>
                <input type="text" defaultValue="Beryl-AX" className="w-full p-2 bg-gray-700 rounded border border-gray-600" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">IP Address</label>
                <input type="text" defaultValue="192.168.8.1" className="w-full p-2 bg-gray-700 rounded border border-gray-600" />
              </div>
            </div>
            <button className="bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded font-bold">Save Changes</button>
          </div>
        );
      case 'storage':
        return <div className="py-10 text-center text-gray-500 italic">Storage settings are managed via setup.sh</div>;
      default:
        return <div className="py-10 text-center text-gray-500 italic">Configuration for {activeTab} coming soon.</div>;
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden flex flex-col md:flex-row min-h-[400px]">
      <div className="w-full md:w-64 bg-gray-900 border-r border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-colors ${
              activeTab === tab.id 
                ? 'bg-gray-800 text-yellow-500 border-r-4 border-yellow-500' 
                : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
            }`}
          >
            {tab.icon}
            <span className="font-medium">{tab.name}</span>
          </button>
        ))}
      </div>
      <div className="flex-1 p-8 text-gray-200">
        {renderContent()}
      </div>
    </div>
  );
}
