import { useState, useEffect } from 'react';
import { Receiver } from '../types';
import { MapPin, Heart, Phone, Users } from 'lucide-react';
import { api } from '../services/api';

export default function ReceiversList() {
  const [receivers, setReceivers] = useState<Receiver[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReceivers = async () => {
      try {
        const data = await api.getReceivers();
        setReceivers(data);
      } catch (error) {
        console.error("Failed to fetch receivers", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReceivers();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading receivers...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-rose-100 rounded-full text-rose-600">
          <Heart size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Registered NGOs & Receivers</h1>
          <p className="text-stone-600">List of organizations requesting food assistance.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Organization Name</th>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold">Meals Required</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {receivers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-stone-500">
                    No receivers registered yet.
                  </td>
                </tr>
              ) : (
                receivers.map((receiver) => (
                  <tr key={receiver.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-stone-900">
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-stone-400" />
                        {receiver.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-stone-400" />
                        {receiver.location}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-rose-600">{receiver.mealsRequired} meals</span>
                    </td>
                    <td className="px-6 py-4 text-stone-600">
                      <div className="flex items-center gap-1.5">
                        <Phone size={14} className="text-stone-400" />
                        {receiver.contact}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {receiver.fulfilled ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          Fulfilled
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
