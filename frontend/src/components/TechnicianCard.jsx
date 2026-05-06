import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { MapPin, Clock, CheckCircle, DollarSign } from 'lucide-react';

const SPECIALIZATION_COLORS = {
  Plumber: 'bg-blue-100 text-blue-700',
  Electrician: 'bg-yellow-100 text-yellow-700',
  Carpenter: 'bg-amber-100 text-amber-700',
  Painter: 'bg-pink-100 text-pink-700',
  Cleaner: 'bg-green-100 text-green-700',
  'AC Repair': 'bg-cyan-100 text-cyan-700',
  Mason: 'bg-stone-100 text-stone-700',
  Welder: 'bg-orange-100 text-orange-700',
  'Pest Control': 'bg-lime-100 text-lime-700',
  Locksmith: 'bg-purple-100 text-purple-700',
};

const TechnicianCard = ({ technician }) => {
  const {
    _id, name, specialization, experience, hourlyRate, location,
    averageRating, totalReviews, isAvailable, isVerified, profileImage,
  } = technician;

  const initials = name?.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  const specColor = SPECIALIZATION_COLORS[specialization] || 'bg-gray-100 text-gray-700';

  return (
    <div className="card overflow-hidden group hover:-translate-y-1 transition-all duration-300">
      {/* Header with gradient */}
      <div className="relative h-2 bg-gradient-to-r from-primary-500 to-primary-700" />

      <div className="p-5">
        {/* Top: Avatar + Name + Badges */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative shrink-0">
            {profileImage ? (
              <img
                src={`http://localhost:5000${profileImage}`}
                alt={name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-primary-100"
              />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg">
                {initials}
              </div>
            )}
            {isAvailable && (
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white" title="Available" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <h3 className="font-heading font-semibold text-gray-900 text-sm truncate">{name}</h3>
              {isVerified && (
                <CheckCircle size={14} className="text-blue-500 shrink-0" title="Verified" />
              )}
            </div>
            <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${specColor}`}>
              {specialization}
            </span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={averageRating} size="sm" />
          <span className="text-xs text-gray-500">{averageRating > 0 ? averageRating.toFixed(1) : 'New'} ({totalReviews} reviews)</span>
        </div>

        {/* Info pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
            <MapPin size={11} />
            {location || 'N/A'}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
            <Clock size={11} />
            {experience} yr{experience !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg">
            <DollarSign size={11} />
            ₹{hourlyRate}/hr
          </div>
        </div>

        {/* Availability */}
        <div className={`text-xs font-medium mb-4 ${isAvailable ? 'text-green-600' : 'text-red-500'}`}>
          {isAvailable ? '● Available Now' : '● Currently Unavailable'}
        </div>

        {/* Action */}
        <Link
          to={`/technicians/${_id}`}
          className={`block w-full text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${
            isAvailable
              ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-primary-200 hover:shadow-lg'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
          onClick={e => !isAvailable && e.preventDefault()}
        >
          {isAvailable ? 'Book Now' : 'Unavailable'}
        </Link>
      </div>
    </div>
  );
};

export default TechnicianCard;
