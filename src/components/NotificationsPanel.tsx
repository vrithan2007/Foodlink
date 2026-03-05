import { useState, useEffect, useRef } from 'react';
import { Bell, Mail, MessageSquare, X } from 'lucide-react';
import { Notification } from '../types';
import { api } from '../services/api';

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    try {
      const data = await api.getNotifications();
      setNotifications(data);
      setUnreadCount(data.filter(n => !n.read).length); // In a real app, we'd track read status per user
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  };

  // Poll for notifications every 5 seconds
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  // Close panel when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={panelRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-stone-600 hover:text-indigo-600 hover:bg-stone-100 rounded-full transition-colors"
      >
        <Bell size={20} />
        {notifications.length > 0 && (
          <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-xl shadow-xl border border-stone-200 overflow-hidden z-50">
          <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
            <h3 className="font-semibold text-stone-800">Notifications</h3>
            <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-stone-600">
              <X size={16} />
            </button>
          </div>
          
          <div className="max-h-[400px] overflow-y-auto divide-y divide-stone-100">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-stone-500 text-sm">
                No notifications yet.
                <br/>Run the matching algorithm to generate alerts.
              </div>
            ) : (
              notifications.map((notification) => (
                <div key={notification.id} className="p-4 hover:bg-stone-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-full shrink-0 ${
                      notification.type === 'sms' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {notification.type === 'sms' ? <MessageSquare size={16} /> : <Mail size={16} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-stone-500 mb-0.5">
                        To: {notification.recipientName}
                      </p>
                      <p className="text-sm text-stone-800 leading-snug">
                        {notification.message}
                      </p>
                      <p className="text-xs text-stone-400 mt-2">
                        {new Date(notification.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
