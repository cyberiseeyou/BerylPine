'use client';
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import DeauthWizard from '@/components/attacks/DeauthWizard';
import { apiFetch } from '@/lib/api';

function DeauthPageContent() {
  const searchParams = useSearchParams();
  const target = searchParams.get('target') || '';

  const handleLaunch = async (data: any) => {
    try {
      await apiFetch('/api/attack/deauth', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      alert('Attack launched successfully!');
    } catch (err: any) {
      alert('Failed to launch attack: ' + err.message);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-100">Deauthentication Attack Wizard</h2>
      <DeauthWizard initialTarget={target} onSubmit={handleLaunch} />
    </div>
  );
}

export default function DeauthPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-400">Loading wizard...</div>}>
      <DeauthPageContent />
    </Suspense>
  );
}
