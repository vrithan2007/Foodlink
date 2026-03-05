import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DonorRegistration from './pages/DonorRegistration';
import ReceiverRegistration from './pages/ReceiverRegistration';
import Dashboard from './pages/Dashboard';
import DonorsList from './pages/DonorsList';
import ReceiversList from './pages/ReceiversList';
import Volunteer from './pages/Volunteer';
import History from './pages/History';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donate" element={<DonorRegistration />} />
          <Route path="/donors" element={<DonorsList />} />
          <Route path="/request" element={<ReceiverRegistration />} />
          <Route path="/receivers" element={<ReceiversList />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </Router>
  );
}
