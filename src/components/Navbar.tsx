import { Link } from 'react-router-dom';
import { Heart, Utensils, BarChart3, Menu, X, Truck, History } from 'lucide-react';
import { useState } from 'react';
import NotificationsPanel from './NotificationsPanel';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Heart className="text-white h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-stone-900 tracking-tight">FoodLink</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/donors" className="flex items-center gap-2 text-stone-600 hover:text-emerald-600 font-medium transition-colors">
              <Utensils size={18} />
              <span>Donors</span>
            </Link>
            <Link to="/receivers" className="flex items-center gap-2 text-stone-600 hover:text-rose-600 font-medium transition-colors">
              <Heart size={18} />
              <span>Receivers</span>
            </Link>
            <Link to="/volunteer" className="flex items-center gap-2 text-stone-600 hover:text-indigo-600 font-medium transition-colors">
              <Truck size={18} />
              <span>Volunteer</span>
            </Link>
            <Link to="/history" className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors">
              <History size={18} />
              <span>History</span>
            </Link>
            <Link to="/dashboard" className="flex items-center gap-2 text-stone-600 hover:text-indigo-600 font-medium transition-colors">
              <BarChart3 size={18} />
              <span>Dashboard</span>
            </Link>
            <div className="pl-4 border-l border-stone-200">
              <NotificationsPanel />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <NotificationsPanel />
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-500 hover:text-stone-700">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/donors" 
              className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-emerald-600 hover:bg-stone-50"
              onClick={() => setIsOpen(false)}
            >
              Donors List
            </Link>
            <Link 
              to="/receivers" 
              className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-rose-600 hover:bg-stone-50"
              onClick={() => setIsOpen(false)}
            >
              Receivers List
            </Link>
            <Link 
              to="/volunteer" 
              className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-indigo-600 hover:bg-stone-50"
              onClick={() => setIsOpen(false)}
            >
              Volunteer Portal
            </Link>
            <Link 
              to="/history" 
              className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-stone-900 hover:bg-stone-50"
              onClick={() => setIsOpen(false)}
            >
              History
            </Link>
            <Link 
              to="/dashboard" 
              className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 hover:text-indigo-600 hover:bg-stone-50"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
