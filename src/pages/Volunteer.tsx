import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Match } from '../types';
import { Clock, MapPin, CheckCircle, Truck, AlertCircle } from 'lucide-react';

export default function Volunteer() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMatches = async () => {
    try {
      const data = await api.getMatches();
      setMatches(data);
    } catch (error) {
      console.error("Failed to fetch matches", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
    const interval = setInterval(fetchMatches, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, []);

  const handleAccept = async (matchId: string) => {
    try {
      await api.acceptMatch(matchId);
      fetchMatches();
    } catch (error) {
      console.error("Failed to accept match", error);
    }
  };

  const handleDeliver = async (matchId: string) => {
    try {
      await api.markDelivered(matchId);
      fetchMatches();
    } catch (error) {
      console.error("Failed to mark delivered", error);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading volunteer dashboard...</div>;

  const pendingMatches = matches.filter(m => m.status === 'pending');
  const myActiveMatches = matches.filter(m => m.status === 'accepted');

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">Volunteer Portal</h1>
        <p className="text-stone-600">Coordinate pickups and deliveries.</p>
      </div>

      {/* Active Pickups Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-stone-800 flex items-center gap-2">
          <Truck className="text-indigo-600" />
          My Active Pickups
        </h2>
        {myActiveMatches.length === 0 ? (
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-8 text-center text-stone-500">
            You have no active pickups. Accept a request below!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myActiveMatches.map(match => (
              <div key={match.id}>
                <ActivePickupCard 
                  match={match} 
                  onDeliver={() => handleDeliver(match.id)} 
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Requests Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-stone-800 flex items-center gap-2">
          <MapPin className="text-emerald-600" />
          Available Pickup Requests
        </h2>
        {pendingMatches.length === 0 ? (
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-8 text-center text-stone-500">
            No pending pickup requests at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingMatches.map(match => (
              <div key={match.id} className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-full">
                    {match.mealsExchanged} meals
                  </span>
                  <span className="text-xs text-stone-500 flex items-center gap-1">
                    <Clock size={12} />
                    Expires in {getTimeRemaining(match.pickupDeadline)}
                  </span>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div>
                    <p className="text-xs text-stone-500 uppercase font-semibold">Pickup From</p>
                    <p className="font-medium text-stone-900">{match.donorName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 uppercase font-semibold">Deliver To</p>
                    <p className="font-medium text-stone-900">{match.receiverName}</p>
                  </div>
                </div>

                <button 
                  onClick={() => handleAccept(match.id)}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Accept Pickup
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ActivePickupCard({ match, onDeliver }: { match: Match, onDeliver: () => void }) {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining(match.pickupDeadline));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(match.pickupDeadline));
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, [match.pickupDeadline]);

  const isUrgent = timeLeft.includes('mins') && parseInt(timeLeft) < 30;

  return (
    <div className="bg-white border-l-4 border-indigo-500 rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg text-stone-800">Pickup #{match.id.slice(-4)}</h3>
          <p className="text-sm text-stone-500">Started: {new Date(match.timestamp).toLocaleTimeString()}</p>
        </div>
        <div className={`px-3 py-1 rounded-lg flex items-center gap-2 ${isUrgent ? 'bg-red-100 text-red-700' : 'bg-indigo-50 text-indigo-700'}`}>
          <Clock size={16} />
          <span className="font-mono font-bold">{timeLeft} left</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-stone-50 p-3 rounded-lg">
          <p className="text-xs text-stone-500 uppercase font-semibold mb-1">From (Donor)</p>
          <p className="font-medium text-stone-900">{match.donorName}</p>
        </div>
        <div className="bg-stone-50 p-3 rounded-lg">
          <p className="text-xs text-stone-500 uppercase font-semibold mb-1">To (Receiver)</p>
          <p className="font-medium text-stone-900">{match.receiverName}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-stone-600 bg-stone-50 p-3 rounded-lg border border-stone-200 mb-4">
        <MapPin size={16} className="shrink-0" />
        <span className="font-mono truncate">{match.route}</span>
      </div>

      <button 
        onClick={onDeliver}
        className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
      >
        <CheckCircle size={20} />
        Confirm Delivery
      </button>
    </div>
  );
}

function getTimeRemaining(deadline: string): string {
  const total = Date.parse(deadline) - Date.now();
  if (total <= 0) return "Expired";
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  return `${hours}h ${minutes}m`;
}
