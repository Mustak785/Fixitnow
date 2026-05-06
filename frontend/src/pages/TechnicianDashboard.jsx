import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { Calendar, Clock, MapPin, User, CheckCircle, DollarSign } from 'lucide-react';

const STATUS_OPTIONS = ['confirmed', 'in-progress', 'completed'];

const TechnicianDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/bookings/technician');
      setBookings(data.data || []);
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(); }, []);

  const updateStatus = async (bookingId, status) => {
    setUpdatingId(bookingId);
    try {
      await API.put(`/bookings/${bookingId}/status`, { status });
      toast.success(`Status updated to ${status}`);
      fetchBookings();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Update failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const pending = bookings.filter(b => b.status === 'pending').length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const completed = bookings.filter(b => b.status === 'completed').length;
  const revenue = bookings.filter(b => b.status === 'completed').reduce((s, b) => s + b.totalCost, 0);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="xl" /></div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT">Technician Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome, {user?.name} · {user?.specialization}</p>
        {!user?.isVerified && (
          <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-700">
            ⚠️ Your account is pending admin verification. You won't appear in search results until verified.
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Bookings', value: bookings.length, color: 'bg-blue-500', icon: Calendar },
          { label: 'Pending', value: pending, color: 'bg-yellow-500', icon: Clock },
          { label: 'Completed', value: completed, color: 'bg-green-500', icon: CheckCircle },
          { label: 'Revenue Earned', value: `₹${revenue}`, color: 'bg-primary-500', icon: DollarSign },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
              <Icon size={22} className="text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-dark-DEFAULT">{value}</div>
              <div className="text-xs text-gray-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bookings */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-heading font-semibold text-lg text-dark-DEFAULT">Service Requests</h2>
        </div>

        {bookings.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar size={48} className="text-gray-200 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-600">No bookings yet</h3>
            <p className="text-gray-400 text-sm mt-1">Your service requests will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {bookings.map(booking => (
              <div key={booking._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 font-bold shrink-0">
                    {booking.user?.name?.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-semibold text-sm text-gray-900">{booking.user?.name}</span>
                      <StatusBadge status={booking.status} />
                    </div>
                    <div className="text-sm text-primary-600 font-medium mb-1">{booking.serviceType}</div>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Calendar size={11} /> {new Date(booking.scheduledDate).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1"><MapPin size={11} /> {booking.address}</span>
                      {booking.user?.phone && <span className="flex items-center gap-1"><User size={11} /> {booking.user.phone}</span>}
                    </div>
                    {booking.description && <p className="text-xs text-gray-400 mt-1 italic">"{booking.description}"</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-bold text-sm text-dark-DEFAULT">₹{booking.totalCost}</span>
                  {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                    <select
                      value={booking.status}
                      onChange={e => updateStatus(booking._id, e.target.value)}
                      disabled={updatingId === booking._id}
                      className="text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirm</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Complete</option>
                    </select>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TechnicianDashboard;
