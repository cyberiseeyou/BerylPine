"use client";
import React, { useState } from 'react';

export default function SetupPage() {
  const [rootPassword, setRootPassword] = useState('');
  const [managementSSID, setManagementSSID] = useState('Pineapple_Management');
  const [managementPassword, setManagementPassword] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Applying configuration to OpenWRT... (You may be disconnected)');
    
    try {
      const response = await fetch('/api/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rootPassword, managementSSID, managementPassword }),
      });
      
      const data = await response.json();
      if (response.ok) {
        setStatus(data.message);
        setTimeout(() => {
          window.location.href = '/';
        }, 5000);
      } else {
        setStatus(`Error: ${data.error}`);
      }
    } catch (err: any) {
      setStatus(`Failed to setup: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh', 
      backgroundColor: '#121212',
      color: '#fff'
    }}>
      <div style={{ 
        padding: '40px', 
        backgroundColor: '#1e1e1e', 
        borderRadius: '8px',
        width: '100%',
        maxWidth: '500px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span className="material-icons" style={{ fontSize: '48px', color: '#00e5ff' }}>router</span>
          <h1 style={{ margin: '10px 0 0 0' }}>Initial Setup</h1>
          <p style={{ color: '#aaa', margin: '5px 0 0 0' }}>Configure your Beryl-AX Pineapple</p>
        </div>
        
        <form onSubmit={handleSetup}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Device Root Password</label>
            <input 
              type="password" 
              required
              value={rootPassword}
              onChange={e => setRootPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #333', background: '#2c2c2c', color: '#fff' }}
              placeholder="Root SSH/Web Password"
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Management AP SSID</label>
            <input 
              type="text" 
              required
              value={managementSSID}
              onChange={e => setManagementSSID(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #333', background: '#2c2c2c', color: '#fff' }}
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Management AP Password (WPA2)</label>
            <input 
              type="password" 
              required
              minLength={8}
              value={managementPassword}
              onChange={e => setManagementPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #333', background: '#2c2c2c', color: '#fff' }}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            style={{ 
              width: '100%', 
              padding: '12px', 
              backgroundColor: '#00e5ff', 
              color: '#000', 
              border: 'none', 
              borderRadius: '4px',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'Configuring...' : 'Complete Setup'}
          </button>
        </form>
        
        {status && (
          <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#333', borderRadius: '4px', textAlign: 'center' }}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
