import React, { useState } from 'react';
import { Receiver } from '../types';
import { Heart, MapPin, Phone, Users } from 'lucide-react';
import { api } from '../services/api';

export default function ReceiverRegistration() {
  const [formData, setFormData] = useState<Receiver>({
    name: '',
    location: '',
    mealsRequired: 0,
    contact: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await api.createReceiver(formData);
      setStatus('success');
      setFormData({
          name: '',
          location: '',
          mealsRequired: 0,
          contact: '',
      });
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-rose-100 rounded-full text-rose-600">
            <Heart size={24} />
          </div>
          <h1 className="text-2xl font-bold text-stone-800">NGO Registration</h1>
        </div>
        
        <p className="text-stone-600 mb-8">
          Register your requirement. We will connect you with nearby food donors to fulfill your needs.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">NGO / Organization Name</label>
              <div className="relative">
                <Users className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. City Shelter Home"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Location (City/Area)</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Downtown, New York"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Meals Required</label>
              <input
                type="number"
                min="1"
                required
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                placeholder="Number of meals needed"
                value={formData.mealsRequired || ''}
                onChange={(e) => setFormData({ ...formData, mealsRequired: parseInt(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Contact Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="tel"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all"
                  placeholder="+1 234 567 8900"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-rose-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-rose-700 focus:ring-4 focus:ring-rose-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Registering...' : 'Request Food'}
            </button>
          </div>

          {status === 'success' && (
            <div className="p-4 bg-rose-50 text-rose-700 rounded-lg border border-rose-200">
              Request registered successfully! We will notify you when a match is found.
            </div>
          )}
          {status === 'error' && (
            <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
              Something went wrong. Please try again.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
