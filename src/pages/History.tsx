import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Match } from '../types';
import { Calendar, Clock, MapPin, Search } from 'lucide-react';

export default function History() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await api.getMatches();
        // Filter only delivered matches
        setMatches(data.filter(m => m.status === 'delivered'));
      } catch (error) {
        console.error("Failed to fetch history", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filteredMatches = matches.filter(m => 
    m.donorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.receiverName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="p-8 text-center">Loading history...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Donation History</h1>
          <p className="text-stone-600">Track past donations and impact.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
          <input 
            type="text" 
            placeholder="Search partners..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Donor (Restaurant/Org)</th>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Receiver (NGO)</th>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Impact</th>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredMatches.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-stone-500">
                    No history found matching your search.
                  </td>
                </tr>
              ) : (
                filteredMatches.slice().reverse().map((match) => (
                  <tr key={match.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-stone-600">
                        <Calendar size={14} />
                        <span className="text-sm">{new Date(match.timestamp).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-400 mt-1">
                        <Clock size={14} />
                        <span className="text-xs">{new Date(match.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-stone-900">{match.donorName}</div>
                      <div className="text-xs text-stone-500">ID: {match.donorId.slice(0, 6)}...</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-stone-900">{match.receiverName}</div>
                      <div className="text-xs text-stone-500">ID: {match.receiverId.slice(0, 6)}...</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        {match.mealsExchanged} meals
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-emerald-600 text-sm font-medium">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        Delivered
                      </span>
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
