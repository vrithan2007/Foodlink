export interface Notification {
  id: string;
  recipientId: string; // 'donor' | 'receiver' | 'admin' or specific ID
  recipientName: string;
  message: string;
  type: 'sms' | 'email';
  timestamp: string;
  read: boolean;
}

export interface Donor {
  id?: string;
  name: string;
  type: string;
  location: string;
  foodType: string;
  quantity: number;
  pickupTime: string;
  contact: string;
  available?: boolean;
}

export interface Receiver {
  id?: string;
  name: string;
  location: string;
  mealsRequired: number;
  contact: string;
  fulfilled?: boolean;
}

export interface Match {
  id: string;
  donorId: string;
  receiverId: string;
  donorName: string;
  receiverName: string;
  mealsExchanged: number;
  timestamp: string;
  route: string;
  status: 'pending' | 'accepted' | 'delivered' | 'expired';
  pickupDeadline: string;
  volunteerId?: string;
}

export interface Stats {
  totalDonated: number;
  totalMatches: number;
  co2Saved: number;
  activeDonors: number;
  pendingReceivers: number;
}
