import { useState, useEffect } from 'react';
import { Stats, Match, Donor, Receiver } from '../types';
import { RefreshCw, Leaf, Users, HandHeart, Route, MapPin, Clock, Phone, Truck, CheckCircle } from 'lucide-react';
import { api } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [receivers, setReceivers] = useState<Receiver[]>([]);
  const [loading, setLoading] = useState(true);
  const [matching, setMatching] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [matchesData, donorsData, receiversData] = await Promise.all([
        api.getMatches(),
        api.getDonors(),
        api.getReceivers()
      ]);
      
      setMatches(matchesData);
      setDonors(donorsData);
      setReceivers(receiversData);

      // Derive stats from data
      const totalDonated = matchesData.reduce((sum, m) => sum + m.mealsExchanged, 0);
      const co2Saved = totalDonated * 0.5;
      
      setStats({
        totalDonated,
        totalMatches: matchesData.length,
        co2Saved,
        activeDonors: donorsData.filter(d => d.available).length,
        pendingReceivers: receiversData.filter(r => !r.fulfilled).length
      });

    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setLoading(false);
    }
  };

  const runMatching = async () => {
    setMatching(true);
    try {
      await api.runMatching();
      await fetchData();
    } catch (error) {
      console.error("Matching failed", error);
    } finally {
      setMatching(false);
    }
  };

  const handleMarkDelivered = async (matchId: string) => {
    try {
      await api.markDelivered(matchId);
      await fetchData(); // Refresh to update UI
    } catch (error) {
      console.error("Failed to mark delivered", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading && !stats) return <div className="p-8 text-center">Loading dashboard...</div>;

  const activeDonors = donors.filter(d => d.available);
  const pendingReceivers = receivers.filter(r => !r.fulfilled);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-800">Impact Dashboard</h1>
          <p className="text-stone-600 mt-1">Real-time overview of food redistribution</p>
        </div>
        <button 
          onClick={runMatching}
          disabled={matching}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-70 shadow-sm"
        >
          <RefreshCw size={20} className={matching ? "animate-spin" : ""} />
          {matching ? 'Running Algorithm...' : 'Run Matching Algorithm'}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
              <HandHeart size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500">Total Donated</p>
              <p className="text-2xl font-bold text-stone-800">{stats?.totalDonated} <span className="text-sm font-normal text-stone-400">meals</span></p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500">Matches Created</p>
              <p className="text-2xl font-bold text-stone-800">{stats?.totalMatches}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-full">
              <Leaf size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500">CO₂ Saved</p>
              <p className="text-2xl font-bold text-stone-800">{stats?.co2Saved} <span className="text-sm font-normal text-stone-400">kg</span></p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-full">
              <RefreshCw size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500">Pending Requests</p>
              <p className="text-2xl font-bold text-stone-800">{stats?.pendingReceivers}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Donors List */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-stone-100 bg-emerald-50/50">
            <div className="flex items-center gap-2">
              <HandHeart className="text-emerald-600" size={20} />
              <h2 className="text-lg font-bold text-stone-800">Available Donations</h2>
            </div>
          </div>
          <div className="divide-y divide-stone-100 max-h-[400px] overflow-y-auto">
            {activeDonors.length === 0 ? (
              <div className="p-8 text-center text-stone-500">No active donations available.</div>
            ) : (
              activeDonors.map((donor) => (
                <div key={donor.id} className="p-4 hover:bg-stone-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-stone-800">{donor.name}</h3>
                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">
                      {donor.quantity} meals
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-stone-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-stone-400" />
                      <span>{donor.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-stone-400" />
                      <span>Pickup: {donor.pickupTime}</span>
                    </div>
                    {donor.contact && (
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="text-stone-400" />
                        <span>{donor.contact}</span>
                      </div>
                    )}
                    <div className="text-xs text-stone-400 mt-2">
                      {donor.type} • {donor.foodType}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pending Receivers List */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-stone-100 bg-rose-50/50">
            <div className="flex items-center gap-2">
              <Users className="text-rose-600" size={20} />
              <h2 className="text-lg font-bold text-stone-800">Pending Requests</h2>
            </div>
          </div>
          <div className="divide-y divide-stone-100 max-h-[400px] overflow-y-auto">
            {pendingReceivers.length === 0 ? (
              <div className="p-8 text-center text-stone-500">No pending requests.</div>
            ) : (
              pendingReceivers.map((receiver) => (
                <div key={receiver.id} className="p-4 hover:bg-stone-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-stone-800">{receiver.name}</h3>
                    <span className="bg-rose-100 text-rose-700 text-xs px-2 py-1 rounded-full font-medium">
                      Needs {receiver.mealsRequired} meals
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-stone-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-stone-400" />
                      <span>{receiver.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-stone-400" />
                      <span>{receiver.contact}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Matches List */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-6 border-b border-stone-100 bg-indigo-50/50">
          <div className="flex items-center gap-2">
            <Route className="text-indigo-600" size={20} />
            <h2 className="text-lg font-bold text-stone-800">Recent Matches & Routes</h2>
          </div>
        </div>
        
        {matches.length === 0 ? (
          <div className="p-12 text-center text-stone-500">
            No matches created yet. Register donors and receivers, then run the matching algorithm.
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {matches.slice().reverse().map((match) => (
              <div key={match.id} className="p-6 hover:bg-stone-50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-emerald-700">{match.donorName}</span>
                    <span className="text-stone-400">→</span>
                    <span className="font-semibold text-rose-700">{match.receiverName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      match.status === 'delivered' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {match.status === 'delivered' ? 'Delivered' : 'Pending Delivery'}
                    </span>
                    <div className="text-sm text-stone-500 bg-stone-100 px-3 py-1 rounded-full w-fit">
                      {match.mealsExchanged} meals exchanged
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between gap-4 bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-3 text-sm text-stone-600">
                    <Route size={18} className="text-blue-500 mt-0.5 shrink-0" />
                    <span className="font-mono">{match.route}</span>
                  </div>
                  {match.status !== 'delivered' && (
                    <button 
                      onClick={() => handleMarkDelivered(match.id)}
                      className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-sm shrink-0"
                    >
                      <CheckCircle size={14} />
                      Mark Delivered
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
