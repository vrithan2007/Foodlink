import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Data Interfaces
interface Donor {
  id: string;
  name: string;
  type: string;
  location: string;
  foodType: string;
  quantity: number; // Number of meals
  pickupTime: string;
  contact: string;
  available: boolean;
}

interface Receiver {
  id: string;
  name: string;
  location: string;
  mealsRequired: number;
  contact: string;
  fulfilled: boolean;
}

interface Match {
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

interface Notification {
  id: string;
  recipientId: string;
  recipientName: string;
  message: string;
  type: 'sms' | 'email';
  timestamp: string;
  read: boolean;
}

// In-memory storage
let donors: Donor[] = [];
let receivers: Receiver[] = [];
let matches: Match[] = [];
let notifications: Notification[] = [];

async function startServer() {
  const app = express();
  // Allow overriding the port via environment variable for flexibility (useful if 3000 is in use)
  const PORT = parseInt(process.env.PORT || '') || 3000;

  app.use(express.json());

  // API Routes
  
  // Get notifications
  app.get('/api/notifications', (req, res) => {
    // Sort by newest first
    res.json(notifications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
  });

  // Mark notifications as read (optional, for future use)
  app.post('/api/notifications/mark-read', (req, res) => {
    notifications.forEach(n => n.read = true);
    res.json({ success: true });
  });

  // Get all donors
  app.get('/api/donors', (req, res) => {
    res.json(donors);
  });

  // Add donor
  app.post('/api/donors', (req, res) => {
    const donor: Donor = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...req.body,
      available: true
    };
    donors.push(donor);
    res.status(201).json(donor);
  });

  // Get all receivers
  app.get('/api/receivers', (req, res) => {
    res.json(receivers);
  });

  // Add receiver
  app.post('/api/receivers', (req, res) => {
    const receiver: Receiver = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...req.body,
      fulfilled: false
    };
    receivers.push(receiver);
    res.status(201).json(receiver);
  });

  // Trigger Matching Logic
  app.post('/api/match', (req, res) => {
    const newMatches: Match[] = [];
    
    // Simple greedy matching algorithm
    // Iterate through unfulfilled receivers
    for (const receiver of receivers.filter(r => !r.fulfilled)) {
      // Find available donors with ANY food
      // Preference: Same location first, then largest quantity
      const potentialDonors = donors.filter(d => d.available && d.quantity > 0);
      
      if (potentialDonors.length > 0) {
        // Sort by location match (same location comes first), then by quantity (descending)
        potentialDonors.sort((a, b) => {
          // Priority 1: Location Match
          const aLoc = a.location.toLowerCase() === receiver.location.toLowerCase();
          const bLoc = b.location.toLowerCase() === receiver.location.toLowerCase();
          if (aLoc && !bLoc) return -1;
          if (!aLoc && bLoc) return 1;
          
          // Priority 2: Quantity (Descending) - prioritize donors who can fulfill more
          return b.quantity - a.quantity;
        });

        const bestDonor = potentialDonors[0];
        
        // Determine exchange amount (can be partial)
        const amountToExchange = Math.min(bestDonor.quantity, receiver.mealsRequired);

        // Create Match
        const match: Match = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          donorId: bestDonor.id,
          receiverId: receiver.id,
          donorName: bestDonor.name,
          receiverName: receiver.name,
          mealsExchanged: amountToExchange,
          timestamp: new Date().toISOString(),
          route: `Pickup from ${bestDonor.name} (${bestDonor.location}) → Deliver to ${receiver.name} (${receiver.location})`,
          status: 'pending',
          pickupDeadline: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString() // 2 hours from now
        };

        // Generate Notifications (Simulating SMS/Email)
        
        // 1. Notify Donor (SMS Simulation)
        notifications.push({
          id: Date.now().toString() + 'd',
          recipientId: bestDonor.id,
          recipientName: bestDonor.name,
          message: `SMS ALERT: Hello ${bestDonor.name}, we found a match! ${receiver.name} will pick up ${amountToExchange} meals. Please have them ready by ${bestDonor.pickupTime}.`,
          type: 'sms',
          timestamp: new Date().toISOString(),
          read: false
        });

        // 2. Notify Receiver (Email Simulation)
        notifications.push({
          id: Date.now().toString() + 'r',
          recipientId: receiver.id,
          recipientName: receiver.name,
          message: `EMAIL ALERT: Confirmed Pickup! You have been matched with ${bestDonor.name} for ${amountToExchange} meals. Location: ${bestDonor.location}. Contact: ${bestDonor.contact}.`,
          type: 'email',
          timestamp: new Date().toISOString(),
          read: false
        });

        // Update states
        bestDonor.quantity -= amountToExchange;
        if (bestDonor.quantity <= 0) {
          bestDonor.available = false;
        }
        
        // Update receiver requirement
        receiver.mealsRequired -= amountToExchange;
        if (receiver.mealsRequired <= 0) {
            receiver.fulfilled = true;
        }

        matches.push(match);
        newMatches.push(match);
      }
    }

    res.json({ 
      message: `Matching complete. ${newMatches.length} new matches created.`,
      newMatches 
    });
  });

  // Get Stats
  app.get('/api/stats', (req, res) => {
    const totalDonated = matches.reduce((sum, m) => sum + m.mealsExchanged, 0);
    const co2Saved = totalDonated * 0.5; // 0.5 kg CO2 per meal

    res.json({
      totalDonated,
      totalMatches: matches.length,
      co2Saved,
      activeDonors: donors.filter(d => d.available).length,
      pendingReceivers: receivers.filter(r => !r.fulfilled).length
    });
  });

  // Get Matches
  app.get('/api/matches', (req, res) => {
    res.json(matches);
  });

  // Accept match (Volunteer)
  app.post('/api/matches/:id/accept', (req, res) => {
    const matchId = req.params.id;
    const match = matches.find(m => m.id === matchId);
    
    if (match) {
      if (match.status !== 'pending') {
        return res.status(400).json({ error: "Match is not available for pickup" });
      }
      match.status = 'accepted';
      match.volunteerId = 'vol-' + Math.random().toString(36).substr(2, 5); // Simulate volunteer ID
      
      res.json({ success: true, match });
    } else {
      res.status(404).json({ error: "Match not found" });
    }
  });

  // Mark match as delivered
  app.post('/api/matches/:id/deliver', (req, res) => {
    const matchId = req.params.id;
    const match = matches.find(m => m.id === matchId);
    
    if (match) {
      match.status = 'delivered';
      
      // Notify Receiver
      notifications.push({
        id: Date.now().toString() + 'del',
        recipientId: match.receiverId,
        recipientName: match.receiverName,
        message: `DELIVERY UPDATE: Your food from ${match.donorName} has been marked as DELIVERED. Enjoy!`,
        type: 'sms',
        timestamp: new Date().toISOString(),
        read: false
      });

      res.json({ success: true, match });
    } else {
      res.status(404).json({ error: "Match not found" });
    }
  });

  // Reset Data (for demo purposes)
  app.post('/api/reset', (req, res) => {
    donors = [];
    receivers = [];
    matches = [];
    res.json({ message: "Data reset successfully" });
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Try setting a different PORT environment variable.`);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer();
