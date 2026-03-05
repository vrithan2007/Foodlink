import React, { useState } from 'react';
import { Donor } from '../types';
import { Utensils, MapPin, Clock, User, Package, Phone } from 'lucide-react';
import { api } from '../services/api';

export default function DonorRegistration() {
  const [formData, setFormData] = useState<Donor>({
    name: '',
    type: 'Restaurant',
    location: '',
    foodType: '',
    quantity: 0,
    pickupTime: '',
    contact: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await api.createDonor(formData);
      setStatus('success');
      setFormData({
          name: '',
          type: 'Restaurant',
          location: '',
          foodType: '',
          quantity: 0,
          pickupTime: '',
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
          <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
            <Utensils size={24} />
          </div>
          <h1 className="text-2xl font-bold text-stone-800">Donor Registration</h1>
        </div>
        
        <p className="text-stone-600 mb-8">
          Register your surplus food to help those in need. We'll match you with a nearby NGO.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Organization Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Tasty Bites Restaurant"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Organization Type</label>
              <select
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all bg-white"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="Restaurant">Restaurant</option>
                <option value="Hostel">Hostel/Mess</option>
                <option value="Event">Event Organizer</option>
                <option value="Bakery">Bakery</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Location (City/Area)</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Downtown, New York"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Contact Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="tel"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="+1 234 567 8900"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Pickup Time</label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="time"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  value={formData.pickupTime}
                  onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Food Type</label>
              <div className="relative">
                <Package className="absolute left-3 top-3 text-stone-400" size={18} />
                <input
                  type="text"
                  required
                  className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Rice, Curry, Bread"
                  value={formData.foodType}
                  onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Quantity (Meals)</label>
              <input
                type="number"
                min="1"
                required
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                placeholder="Number of people it can serve"
                value={formData.quantity || ''}
                onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Registering...' : 'Register Donation'}
            </button>
          </div>

          {status === 'success' && (
            <div className="p-4 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200">
              Donation registered successfully! Thank you for your contribution.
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
