import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import BookingModal from '../components/BookingModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { MapPin, Clock, DollarSign, CheckCircle, Phone, Mail, Star, ArrowLeft, Calendar } from 'lucide-react';
import { toast } from 'react-toastify';

const TechnicianDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const { data: res } = await API.get(`/technicians/${id}`);
        setData(res.data);
      } catch {
        toast.error('Technician not found');
        navigate('/technicians');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <div className="flex justify-center items-center min-h-screen"><LoadingSpinner size="xl" /></div>;
  if (!data) return null;

  const { technician, reviews } = data;

  const handleBookClick = () => {
    if (!user) {
      toast.info('Please login to book a service');
      navigate('/login');
      return;
    }
    if (user.role !== 'user') {
      toast.error('Only homeowners can book services');
      return;
    }
    setShowBooking(true);
  };

  const ratingDist = [5, 4, 3, 2, 1].map(n => ({
    star: n,
    count: reviews.filter(r => r.rating === n).length,
    pct: reviews.length ? Math.round((reviews.filter(r => r.rating === n).length / reviews.length) * 100) : 0,
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-primary-500 text-sm font-medium mb-6 transition-colors">
        <ArrowLeft size={16} /> Back to Technicians
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <div className="card p-6">
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              {/* Avatar */}
              <div className="relative shrink-0">
                {technician.profileImage ? (
                  <img src={`http://localhost:5000${technician.profileImage}`} alt={technician.name}
                    className="w-28 h-28 rounded-3xl object-cover ring-4 ring-primary-100" />
                ) : (
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary-400 to-primary-700 flex items-center justify-center text-white text-4xl font-bold">
                    {technician.name?.charAt(0)}
                  </div>
                )}
                {technician.isAvailable && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT">{technician.name}</h1>
                      {technician.isVerified && (
                        <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
                          <CheckCircle size={11} /> Verified
                        </span>
                      )}
                    </div>
                    <div className="text-primary-500 font-semibold text-lg mb-2">{technician.specialization}</div>
                    <StarRating rating={technician.averageRating} size="md" showCount totalReviews={technician.totalReviews} />
                  </div>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${technician.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                    {technician.isAvailable ? '● Available' : '● Unavailable'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 mt-4">
                  <div className="flex items-center gap-1.5 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-xl">
                    <MapPin size={14} className="text-primary-500" /> {technician.location || 'N/A'}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-xl">
                    <Clock size={14} className="text-primary-500" /> {technician.experience} years exp.
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-xl">
                    <DollarSign size={14} className="text-primary-500" /> ₹{technician.hourlyRate}/hr
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            {technician.bio && (
              <div className="mt-5 pt-5 border-t border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-2">About</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{technician.bio}</p>
              </div>
            )}

            {/* Contact */}
            <div className="mt-5 pt-5 border-t border-gray-100 flex gap-4">
              {technician.phone && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={14} className="text-primary-500" /> {technician.phone}
                </div>
              )}
              {technician.email && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={14} className="text-primary-500" /> {technician.email}
                </div>
              )}
            </div>
          </div>

          {/* Reviews */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading font-bold text-lg text-dark-DEFAULT">Customer Reviews</h2>
              <span className="text-sm text-gray-500">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</span>
            </div>

            {/* Rating breakdown */}
            {reviews.length > 0 && (
              <div className="flex gap-6 mb-6 pb-6 border-b border-gray-100">
                <div className="text-center">
                  <div className="text-4xl font-bold text-dark-DEFAULT">{technician.averageRating.toFixed(1)}</div>
                  <StarRating rating={technician.averageRating} size="md" />
                  <div className="text-xs text-gray-400 mt-1">{reviews.length} reviews</div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {ratingDist.map(({ star, count, pct }) => (
                    <div key={star} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-4">{star}</span>
                      <Star size={12} className="text-yellow-400 fill-yellow-400 shrink-0" />
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-gray-400 w-5">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Review list */}
            {reviews.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Star size={32} className="mx-auto mb-2 text-gray-200" />
                <p className="text-sm">No reviews yet. Be the first to leave one!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review._id} className="border-b border-gray-50 pb-4 last:border-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm">
                          {review.user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-gray-800">{review.user?.name}</p>
                          <StarRating rating={review.rating} size="sm" />
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    {review.comment && <p className="text-sm text-gray-600 ml-12">{review.comment}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Booking Panel */}
        <div>
          <div className="card p-6 sticky top-20">
            <div className="text-center mb-5">
              <div className="text-3xl font-bold text-dark-DEFAULT">₹{technician.hourlyRate}</div>
              <div className="text-sm text-gray-500">per hour</div>
            </div>

            <div className="space-y-3 mb-5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Estimated (2 hrs)</span>
                <span className="font-semibold text-dark-DEFAULT">₹{technician.hourlyRate * 2}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Service charge</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-dark-DEFAULT">
                <span>Total estimate</span>
                <span>₹{technician.hourlyRate * 2}</span>
              </div>
            </div>

            <button
              onClick={handleBookClick}
              disabled={!technician.isAvailable}
              className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${
                technician.isAvailable
                  ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg hover:shadow-primary-200 hover:shadow-xl hover:-translate-y-0.5'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {technician.isAvailable ? (
                <span className="flex items-center justify-center gap-2"><Calendar size={16} /> Book Now</span>
              ) : 'Currently Unavailable'}
            </button>

            <div className="mt-4 p-3 bg-green-50 rounded-xl text-xs text-green-700 flex items-start gap-2">
              <CheckCircle size={14} className="shrink-0 mt-0.5" />
              100% satisfaction guaranteed. Pay only after the job is done.
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          technician={technician}
          onClose={() => setShowBooking(false)}
          onSuccess={() => navigate('/dashboard')}
        />
      )}
    </div>
  );
};

export default TechnicianDetail;
