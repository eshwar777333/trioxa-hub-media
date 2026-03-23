import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, RefreshCw, Trash2, Eye, EyeOff } from 'lucide-react';
import { apiFetch } from '../services/api';

interface Booking {
  date: string;
  name: string;
  email: string;
  message: string;
  type: string;
}

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const ADMIN_PASSWORD = 'admin123'; // Simple password (change to your preference)

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await apiFetch('/api/bookings');
      const data = await response.json();
      setBookings(data || []);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
      alert('Failed to load bookings');
    }
    setLoading(false);
  };

  useEffect(() => {
    if (authenticated) {
      fetchBookings();
    }
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setPasswordInput('');
    } else {
      alert('Wrong password!');
    }
  };

  const downloadAsJSON = () => {
    const dataStr = JSON.stringify(bookings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bookings-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const downloadAsCSV = () => {
    if (bookings.length === 0) {
      alert('No bookings to download');
      return;
    }
    const headers = ['Date', 'Name', 'Email', 'Message', 'Type'];
    const rows = bookings.map(b => [
      `"${b.date}"`,
      `"${b.name}"`,
      `"${b.email}"`,
      `"${b.message}"`,
      `"${b.type}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const clearAllBookings = () => {
    if (window.confirm('Are you sure? This will delete all bookings permanently!')) {
      apiFetch('/api/bookings', { method: 'DELETE' })
        .then(() => {
          setBookings([]);
          alert('All bookings cleared');
        })
        .catch(err => alert('Failed to clear bookings: ' + err));
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-3xl w-full max-w-md border border-white/10"
        >
          <h1 className="text-4xl font-display font-bold mb-2">Admin Access</h1>
          <p className="text-white/50 mb-8">Enter password to view bookings</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <button
              type="submit"
              className="w-full bg-primary py-3 rounded-xl font-bold hover:bg-primary/80 transition-all"
            >
              Login
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-display font-bold mb-2">Bookings Dashboard</h1>
              <p className="text-white/50">Total: {bookings.length} booking(s)</p>
            </div>
            <button
              onClick={() => setAuthenticated(false)}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg font-medium transition-all"
            >
              Logout
            </button>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={fetchBookings}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-3 bg-primary hover:bg-primary/80 rounded-lg font-bold transition-all disabled:opacity-50"
            >
              <RefreshCw size={18} />
              Refresh
            </button>
            <button
              onClick={downloadAsJSON}
              disabled={bookings.length === 0}
              className="flex items-center gap-2 px-4 py-3 bg-secondary hover:bg-secondary/80 rounded-lg font-bold transition-all disabled:opacity-50"
            >
              <Download size={18} />
              JSON
            </button>
            <button
              onClick={downloadAsCSV}
              disabled={bookings.length === 0}
              className="flex items-center gap-2 px-4 py-3 bg-accent hover:bg-accent/80 rounded-lg font-bold transition-all disabled:opacity-50 text-dark"
            >
              <Download size={18} />
              CSV
            </button>
            <button
              onClick={clearAllBookings}
              disabled={bookings.length === 0}
              className="flex items-center gap-2 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-lg font-bold transition-all disabled:opacity-50 text-red-400"
            >
              <Trash2 size={18} />
              Clear All
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-white/50">Loading bookings...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="glass p-12 rounded-2xl text-center border border-white/10">
              <p className="text-white/50 text-lg">No bookings yet</p>
            </div>
          ) : (
            <div className="glass rounded-2xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold text-white">Date</th>
                      <th className="px-6 py-4 text-left font-bold text-white">Name</th>
                      <th className="px-6 py-4 text-left font-bold text-white">Email</th>
                      <th className="px-6 py-4 text-left font-bold text-white">Message</th>
                      <th className="px-6 py-4 text-left font-bold text-white">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {bookings.map((booking, idx) => (
                      <motion.tr
                        key={idx}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="hover:bg-white/5 transition-colors"
                      >
                        <td className="px-6 py-4 text-white/70">{booking.date}</td>
                        <td className="px-6 py-4 font-medium">{booking.name}</td>
                        <td className="px-6 py-4 text-white/70 break-all">{booking.email}</td>
                        <td className="px-6 py-4 text-white/70 max-w-xs truncate" title={booking.message}>{booking.message}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold">
                            {booking.type}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
