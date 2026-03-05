import { Donor, Receiver, Match, Stats, Notification } from '../types';

export const api = {
  async getNotifications(): Promise<Notification[]> {
    const res = await fetch('/api/notifications');
    if (!res.ok) throw new Error('Failed to fetch notifications');
    return res.json();
  },

  async getDonors(): Promise<Donor[]> {
    const res = await fetch('/api/donors');
    if (!res.ok) throw new Error('Failed to fetch donors');
    return res.json();
  },

  async createDonor(donor: Donor): Promise<Donor> {
    const res = await fetch('/api/donors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donor),
    });
    if (!res.ok) throw new Error('Failed to create donor');
    return res.json();
  },

  async getReceivers(): Promise<Receiver[]> {
    const res = await fetch('/api/receivers');
    if (!res.ok) throw new Error('Failed to fetch receivers');
    return res.json();
  },

  async createReceiver(receiver: Receiver): Promise<Receiver> {
    const res = await fetch('/api/receivers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(receiver),
    });
    if (!res.ok) throw new Error('Failed to create receiver');
    return res.json();
  },

  async getMatches(): Promise<Match[]> {
    const res = await fetch('/api/matches');
    if (!res.ok) throw new Error('Failed to fetch matches');
    return res.json();
  },

  async markDelivered(matchId: string): Promise<void> {
    const res = await fetch(`/api/matches/${matchId}/deliver`, {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to mark as delivered');
  },

  async acceptMatch(matchId: string): Promise<void> {
    const res = await fetch(`/api/matches/${matchId}/accept`, {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to accept match');
  },

  async runMatching(): Promise<{ message: string; newMatches: Match[] }> {
    const res = await fetch('/api/match', { method: 'POST' });
    if (!res.ok) throw new Error('Failed to run matching');
    return res.json();
  },
  
  // Optional: Keep stats API if needed, but we can also derive it
  async getStats(): Promise<Stats> {
    const res = await fetch('/api/stats');
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  }
};
