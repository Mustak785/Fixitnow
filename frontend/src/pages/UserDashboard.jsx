import { useState, useEffect } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import StarRating, { InteractiveStarRating } from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { User, Phone, MapPin, Calendar, X, Star, Edit2, Check } from 'lucide-react';

const StatCard = ({ title, value, color, icon: Icon }) => (
  <div className="card p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
      <Icon size={22} className="text-white" />
    </div>
    <div>
      <div className="text-2xl font-bold text-dark-DEFAULT">{value}</div>
      <div className="text-xs text-gray-500 font-medium">{title}</div>
    </div>
  </div>
);

const ReviewModal = ({ booking, onClose, onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await API.post(`/bookings/${booking._id}/review`, { rating, comment });
      toast.success('Review submitted successfully!');
      onSubmit();
      onClose();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-heading font-bold text-lg">Leave a Review</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <p className="text-gray-500 text-sm mb-4">How was your experience with {booking.technician?.name}?</p>
        <div className="mb-4">
          <InteractiveStarRating value={rating} onChange={setRating} />
        </div>
        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Share your experience..."
          rows={4}
          className="input resize-none mb-4"
        />
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={loading} className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
            {loading ? <LoadingSpinner size="sm" /> : <><Star size={15} /> Submit</>}
          </button>
        </div>
      </div>
    </div>
  );
};

const UserDashboard = () => {
  const { user, updateUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const [reviewBooking, setReviewBooking] = useState(null);
  const [profileEdit, setProfileEdit] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [dashRes, bookingsRes] = await Promise.all([
        API.get('/users/dashboard'),
        API.get('/bookings/my'),
      ]);
      setStats(dashRes.data.data.stats);
      setBookings(bookingsRes.data.data || []);
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await API.put(`/bookings/${id}/cancel`);
      toast.success('Booking cancelled');
      fetchData();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Cannot cancel');
    }
  };

  const handleProfileSave = async () => {
    setSavingProfile(true);
    try {
      const { data } = await API.put('/users/profile', profileEdit);
      updateUser(data.data);
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
    finally { setSavingProfile(false); }
  };

  const STAT_CARDS = [
    { title: 'Total Bookings', key: 'totalBookings', color: 'bg-blue-500', icon: Calendar },
    { title: 'Pending', key: 'pending', color: 'bg-yellow-500', icon: Calendar },
    { title: 'Completed', key: 'completed', color: 'bg-green-500', icon: Check },
    { title: 'Cancelled', key: 'cancelled', color: 'bg-red-500', icon: X },
  ];

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="xl" /></div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT">My Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map(({ title, key, color, icon }) => (
          <StatCard key={key} title={title} value={stats?.[key] ?? 0} color={color} icon={icon} />
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-6">
        {['bookings', 'profile'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${activeTab === tab ? 'bg-white shadow text-primary-600' : 'text-gray-500'}`}
          >
            {tab === 'bookings' ? 'My Bookings' : 'Edit Profile'}
          </button>
        ))}
      </div>

      {/* Bookings Tab */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="card p-12 text-center">
              <Calendar size={48} className="text-gray-200 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-600 mb-1">No bookings yet</h3>
              <p className="text-gray-400 text-sm">Browse technicians and book your first service!</p>
            </div>
          ) : bookings.map(booking => (
            <div key={booking._id} className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 font-bold shrink-0">
                  {booking.technician?.name?.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="font-semibold text-gray-900 text-sm">{booking.technician?.name}</h4>
                    <span className="text-xs text-gray-400">· {booking.technician?.specialization}</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-1">{booking.serviceType}</div>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Calendar size={11} /> {new Date(booking.scheduledDate).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} /> {booking.address}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="font-bold text-dark-DEFAULT text-sm">₹{booking.totalCost}</div>
                  <StatusBadge status={booking.status} />
                </div>
                {booking.status === 'pending' && (
                  <button onClick={() => handleCancel(booking._id)} className="text-xs bg-red-50 text-red-500 hover:bg-red-100 px-3 py-1.5 rounded-lg font-semibold transition-colors">
                    Cancel
                  </button>
                )}
                {booking.status === 'completed' && (
                  <button onClick={() => setReviewBooking(booking)} className="text-xs bg-primary-50 text-primary-600 hover:bg-primary-100 px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1">
                    <Star size={11} /> Review
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="card p-6 max-w-lg">
          <h3 className="font-heading font-semibold text-lg mb-5">Edit Profile</h3>
          <div className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={profileEdit.name} onChange={e => setProfileEdit({ ...profileEdit, name: e.target.value })} className="input pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Phone</label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="tel" value={profileEdit.phone} onChange={e => setProfileEdit({ ...profileEdit, phone: e.target.value })} className="input pl-10" />
              </div>
            </div>
            <div>
              <label className="label">Address</label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={profileEdit.address} onChange={e => setProfileEdit({ ...profileEdit, address: e.target.value })} className="input pl-10" />
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-700">{user?.email}</p>
              </div>
            </div>
            <button onClick={handleProfileSave} disabled={savingProfile} className="btn-primary flex items-center gap-2">
              {savingProfile ? <LoadingSpinner size="sm" /> : <><Edit2 size={15} /> Save Changes</>}
            </button>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewBooking && (
        <ReviewModal booking={reviewBooking} onClose={() => setReviewBooking(null)} onSubmit={fetchData} />
      )}
    </div>
  );
};

export default UserDashboard;
