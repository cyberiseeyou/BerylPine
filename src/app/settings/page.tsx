import React from 'react';
import SettingsTabs from '@/components/settings/SettingsTabs';

export default function SettingsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-100">System Settings</h2>
        <p className="text-gray-400">Configure router hardware, network interfaces, and security preferences</p>
      </div>
      <SettingsTabs />
    </div>
  );
}