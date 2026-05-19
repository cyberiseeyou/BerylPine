"use client";
import React, { useState, useEffect } from 'react';

interface Network {
  bssid: string;
  ssid: string;
  signal: string;
}

export default function ReconPage() {
  const [networks, setNetworks] = useState<Network[]>([]);
  const [scanning, setScanning] = useState(false);
  const [message, setMessage] = useState('');

  const scan = async () => {
    setScanning(true);
    setMessage('Scanning WiFi spectrum...');
    try {
      const res = await fetch('/api/wifi/scan');
      const data = await res.json();
      setNetworks(data.networks || []);
      setMessage(`Found ${data.networks?.length || 0} networks.`);
    } catch (e) {
      setMessage('Scan failed.');
    } finally {
      setScanning(false);
    }
  };

  const handleDeauth = async (bssid: string) => {
    setMessage(`Sending deauth to ${bssid}...`);
    try {
      const res = await fetch('/api/attack/deauth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bssid, count: 5 })
      });
      const data = await res.json();
      setMessage(data.message || data.error);
    } catch (e) {
      setMessage('Attack command failed to send.');
    }
  };

  useEffect(() => {
    scan();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Reconnaissance</h1>
        <button 
          onClick={scan} 
          disabled={scanning}
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#00e5ff', 
            color: '#000', 
            border: 'none', 
            borderRadius: '4px',
            fontWeight: 'bold',
            cursor: scanning ? 'not-allowed' : 'pointer'
          }}
        >
          {scanning ? 'Scanning...' : 'Refresh Scan'}
        </button>
      </div>

      {message && (
        <div style={{ padding: '10px', background: '#333', color: '#00e5ff', borderRadius: '4px', marginBottom: '20px' }}>
          {message}
        </div>
      )}

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1e1e1e', borderRadius: '8px', overflow: 'hidden' }}>
          <thead style={{ background: '#2c2c2c' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: '15px' }}>SSID</th>
              <th style={{ textAlign: 'left', padding: '15px' }}>BSSID</th>
              <th style={{ textAlign: 'left', padding: '15px' }}>Signal</th>
              <th style={{ textAlign: 'right', padding: '15px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {networks.length > 0 ? networks.map((n, i) => (
              <tr key={i} style={{ borderTop: '1px solid #333' }}>
                <td style={{ padding: '15px' }}>{n.ssid}</td>
                <td style={{ padding: '15px', fontFamily: 'monospace', fontSize: '14px' }}>{n.bssid}</td>
                <td style={{ padding: '15px' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <span className="material-icons" style={{ fontSize: '18px', marginRight: '5px' }}>signal_cellular_alt</span>
                        {n.signal}
                    </div>
                </td>
                <td style={{ padding: '15px', textAlign: 'right' }}>
                  <button 
                    onClick={() => handleDeauth(n.bssid)}
                    style={{ 
                      padding: '6px 12px', 
                      backgroundColor: '#ff1744', 
                      color: '#fff', 
                      border: 'none', 
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      marginLeft: '5px'
                    }}
                  >
                    DEAUTH
                  </button>
                  <button 
                    style={{ 
                      padding: '6px 12px', 
                      backgroundColor: '#2979ff', 
                      color: '#fff', 
                      border: 'none', 
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      marginLeft: '5px'
                    }}
                  >
                    TRACK
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} style={{ padding: '30px', textAlign: 'center', color: '#888' }}>
                  No networks found. Try scanning again.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
