'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

type FormData = {
  target: string;
  packets: number;
  reason: string;
};

export default function DeauthWizard({ initialTarget = '', onSubmit }: { initialTarget?: string, onSubmit?: (data: FormData) => void }) {
  const [step, setStep] = useState(1);
  const { register, handleSubmit, watch } = useForm<FormData>({
    defaultValues: { target: initialTarget, packets: 10, reason: '1' }
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const finalSubmit = (data: FormData) => {
    if (onSubmit) {
      onSubmit(data);
    } else {
      console.log('Sending deauth:', data);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded shadow-lg max-w-md mx-auto text-gray-100">
      <div className="flex justify-between mb-6">
        <div className={`h-2 flex-1 rounded ${step >= 1 ? 'bg-yellow-500' : 'bg-gray-600'} mr-2`}></div>
        <div className={`h-2 flex-1 rounded ${step >= 2 ? 'bg-yellow-500' : 'bg-gray-600'}`}></div>
      </div>

      <form onSubmit={handleSubmit(finalSubmit)}>
        {step === 1 && (
          <div>
            <h3 className="text-xl mb-4">Step 1: Select Target</h3>
            <label className="block mb-2">Target IP / MAC</label>
            <input 
              {...register('target', { required: true })}
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 mb-4"
              placeholder="e.g. 192.168.1.50"
            />
            <button type="button" onClick={nextStep} className="bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded font-bold">
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-xl mb-4">Step 2: Attack Intensity</h3>
            <label htmlFor="packets" className="block mb-2">Number of Packets</label>
            <input 
              id="packets"
              type="number"
              {...register('packets', { required: true, min: 1 })}
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 mb-4"
            />
            
            <label htmlFor="reason" className="block mb-2">Reason Code</label>
            <select 
              id="reason"
              {...register('reason')}
              className="w-full p-2 bg-gray-700 rounded border border-gray-600 mb-4"
            >
              <option value="1">Unspecified</option>
              <option value="4">Disassociated due to inactivity</option>
              <option value="7">Class 3 frame received from nonassociated STA</option>
            </select>

            <div className="flex justify-between">
              <button type="button" onClick={prevStep} className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded">
                Back
              </button>
              <button type="submit" className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded font-bold">
                Launch Attack
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
