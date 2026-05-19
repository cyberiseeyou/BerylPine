'use client';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FiX } from 'react-icons/fi';

type SSIDForm = {
  ssid: string;
  encryption: 'OPEN' | 'WPA2';
  password?: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: SSIDForm) => void;
  initialData?: SSIDForm | null;
};

export default function SSIDModal({ isOpen, onClose, onSubmit, initialData }: Props) {
  const { register, handleSubmit, reset, watch } = useForm<SSIDForm>();
  const encryption = watch('encryption');

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ ssid: '', encryption: 'OPEN', password: '' });
    }
  }, [initialData, reset, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg w-full max-w-md border border-gray-700 shadow-2xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-gray-100">{initialData ? 'Edit SSID' : 'Add New SSID'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <FiX size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
          <div>
            <label htmlFor="ssid" className="block text-sm font-medium text-gray-300 mb-1">SSID Name</label>
            <input
              id="ssid"
              {...register('ssid', { required: true })}
              className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white focus:ring-2 focus:ring-yellow-500 outline-none"
              placeholder="e.g. Free_Public_WiFi"
            />
          </div>

          <div>
            <label htmlFor="encryption" className="block text-sm font-medium text-gray-300 mb-1">Encryption</label>
            <select
              id="encryption"
              {...register('encryption')}
              className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white outline-none"
            >
              <option value="OPEN">Open (No Password)</option>
              <option value="WPA2">WPA2 PSK</option>
            </select>
          </div>

          {encryption === 'WPA2' && (
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <input
                id="password"
                type="password"
                {...register('password', { required: true, minLength: 8 })}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white outline-none"
                placeholder="Minimum 8 characters"
              />
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 text-gray-200 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-600 text-white rounded font-bold hover:bg-yellow-500"
            >
              {initialData ? 'Update SSID' : 'Create SSID'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
