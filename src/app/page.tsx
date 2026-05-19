"use client";
import React, { useState, useEffect } from 'react';

export default function DashboardPage() {
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState<string | null>(null);
  const [osInfo, setOsInfo] = useState<{[key: string]: string}>({});

  useEffect(() => {
    const fetchData = () => {
        fetch('/api/system/status')
          .then(res => res.json())
          .then(data => {
              if (data.isSetup === false) {
                  window.location.href = '/setup';
              }
              setStatus(data);
              setLoading(false);
          })
          .catch(console.error);
    };
    
    fetchData();
    const interval = setInterval(fetchData, 8000);
    return () => clearInterval(interval);
  }, []);

  const detectOS = async (ip: string) => {
    setScanning(ip);
    try {
      const res = await fetch('/api/recon/os-detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ip })
      });
      const data = await res.json();
      if (res.ok) {
        setOsInfo(prev => ({ ...prev, [ip]: data.os }));
      } else {
        setOsInfo(prev => ({ ...prev, [ip]: 'Scan Failed' }));
      }
    } catch (e) {
        setOsInfo(prev => ({ ...prev, [ip]: 'Error' }));
    } finally {
      setScanning(null);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          <div style={{ background: '#1e1e1e', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
              <span className="material-icons" style={{ color: '#00e5ff', fontSize: '32px' }}>timer</span>
              <h3 style={{ margin: '10px 0 5px 0' }}>Uptime</h3>
              <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{status ? status.output.split(' ')[2] : '--'}</p>
          </div>
          <div style={{ background: '#1e1e1e', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
              <span className="material-icons" style={{ color: '#ff1744', fontSize: '32px' }}>group</span>
              <h3 style={{ margin: '10px 0 5px 0' }}>Clients</h3>
              <p style={{ fontSize: '18px', fontWeight: 'bold' }}>{status ? status.clients.split('\n').filter(Boolean).length : '0'}</p>
          </div>
      </div>

      <div style={{ marginTop: '30px', background: '#1e1e1e', padding: '20px', borderRadius: '12px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center' }}>
            <span className="material-icons" style={{ marginRight: '10px' }}>devices</span>
            Active DHCP Leases
        </h3>
        <div style={{ marginTop: '15px' }}>
            {status && status.clients && status.clients !== 'No clients connected.' ? (
                status.clients.split('\n').map((line: string, i: number) => {
                    const parts = line.split(' ');
                    const ip = parts[2];
                    const mac = parts[1];
                    const hostname = parts[3] || 'Unknown';
                    
                    return (
                        <div key={i} style={{ padding: '15px', borderBottom: '1px solid #333' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{hostname}</div>
                                    <div style={{ fontSize: '13px', color: '#888' }}>IP: {ip} | MAC: {mac}</div>
                                    {osInfo[ip] && (
                                        <div style={{ marginTop: '8px', color: '#00e5ff', fontSize: '13px', fontWeight: 'bold' }}>
                                            OS: {osInfo[ip]}
                                        </div>
                                    )}
                                </div>
                                <button 
                                    onClick={() => detectOS(ip)}
                                    disabled={scanning === ip}
                                    style={{ 
                                        padding: '5px 10px', 
                                        fontSize: '11px', 
                                        background: '#2c2c2c', 
                                        color: '#fff', 
                                        border: '1px solid #444', 
                                        borderRadius: '4px',
                                        cursor: scanning === ip ? 'not-allowed' : 'pointer'
                                    }}
                                >
                                    {scanning === ip ? 'SCANNING...' : 'DETECT OS'}
                                </button>
                            </div>
                        </div>
                    )
                })
            ) : (
                <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>No clients currently connected.</p>
            )}
        </div>
      </div>
    </div>
  );
}
