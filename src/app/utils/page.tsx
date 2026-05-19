"use client";
import React from 'react';
import ModuleRunner from '@/components/ModuleRunner';

export default function UtilsPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Utilities</h1>
      <p>Administrative and auxiliary tools for device management.</p>

      <div style={{ marginTop: '20px' }}>
        <ModuleRunner 
          moduleName="MAC Changer" 
          description="Spoof the MAC address of a wireless interface."
          defaultCommand="macchanger -r wlan0"
        />
        <hr style={{ margin: '20px 0' }} />
        <ModuleRunner 
          moduleName="Internet Speed Test" 
          description="Test the uplink/downlink speed of the router's connection."
          defaultCommand="curl -s https://raw.githubusercontent.com/sivel/speedtest-cli/master/speedtest.py | python3 -"
        />
        <hr style={{ margin: '20px 0' }} />
        <ModuleRunner 
          moduleName="System Logs" 
          description="View the latest system logs (logread)."
          defaultCommand="logread | tail -n 50"
        />
      </div>
    </div>
  );
}
