import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Utensils, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
            <ShieldCheck size={16} />
            <span>Connecting Surplus to Scarcity</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-stone-900 tracking-tight leading-tight">
            Bridge the Gap Between <br/>
            <span className="text-emerald-600">Surplus</span> and <span className="text-rose-600">Hunger</span>
          </h1>
          
          <p className="text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
            FoodLink connects restaurants, hostels, and event organizers with NGOs to ensure no edible food goes to waste.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              to="/donate"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              <Utensils size={20} />
              I Have Food to Donate
            </Link>
            <Link 
              to="/request"
              className="inline-flex items-center justify-center gap-2 bg-white text-stone-700 border border-stone-200 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-stone-50 transition-all"
            >
              <Heart size={20} />
              I Need Food
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <Utensils size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">For Donors</h3>
            <p className="text-stone-600 leading-relaxed">
              Easily register surplus food from restaurants, events, or hostels. Schedule pickups and track your impact.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
              <Heart size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">For NGOs</h3>
            <p className="text-stone-600 leading-relaxed">
              Get notified about available food in your area. Secure reliable food sources for those you serve.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
              <ArrowRight size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">Smart Matching</h3>
            <p className="text-stone-600 leading-relaxed">
              Our rule-based algorithm instantly connects donors with the nearest receivers to minimize travel time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
