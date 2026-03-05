import { useState, useEffect } from 'react';
import { Donor } from '../types';
import { MapPin, Utensils, Clock, Package, Phone } from 'lucide-react';
import { api } from '../services/api';

export default function DonorsList() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const data = await api.getDonors();
        setDonors(data);
      } catch (error) {
        console.error("Failed to fetch donors", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDonors();
  }, []);

  if (loading) return <div className="p-8 text-center">Loading donors...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
          <Utensils size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Registered Donors</h1>
          <p className="text-stone-600">List of all organizations contributing to the cause.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Organization</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold">Food Details</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Quantity</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {donors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-stone-500">
                    No donors registered yet.
                  </td>
                </tr>
              ) : (
                donors.map((donor) => (
                  <tr key={donor.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-stone-900">{donor.name}</td>
                    <td className="px-6 py-4 text-stone-600">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-800">
                        {donor.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-stone-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-stone-400" />
                        {donor.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-sm">
                          <Package size={14} className="text-stone-400" />
                          {donor.foodType}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-stone-500">
                          <Clock size={12} className="text-stone-400" />
                          Pickup: {donor.pickupTime}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-stone-600">
                      <div className="flex items-center gap-1.5">
                        <Phone size={14} className="text-stone-400" />
                        {donor.contact || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-emerald-600">{donor.quantity} meals</span>
                    </td>
                    <td className="px-6 py-4">
                      {donor.available ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-500">
                          Distributed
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
