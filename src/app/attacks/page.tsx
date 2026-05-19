"use client";
import React from 'react';
import ModuleRunner from '@/components/ModuleRunner';

export default function AttacksPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Attacks</h1>
      <p>Perform targeted attacks against wireless networks and clients.</p>

      <div style={{ marginTop: '20px' }}>
        <ModuleRunner 
          moduleName="Deauthentication (aireplay-ng)" 
          description="Send deauth packets to a specific BSSID to disconnect clients."
          defaultCommand="aireplay-ng -0 5 -a <BSSID> wlan0"
          requiresTarget="wifi"
        />
        <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #333' }} />
        <ModuleRunner 
          moduleName="WPS Brute Force (reaver)" 
          description="Test WPS pins against target APs."
          defaultCommand="reaver -i wlan0 -b <BSSID> -vv"
          requiresTarget="wifi"
        />
      </div>
    </div>
  );
}
