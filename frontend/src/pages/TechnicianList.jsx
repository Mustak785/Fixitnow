import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import TechnicianCard from '../components/TechnicianCard';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, SlidersHorizontal, X } from 'lucide-react';

const SPECIALIZATIONS = ['All', 'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'AC Repair', 'Mason', 'Welder', 'Pest Control', 'Locksmith'];

const TechnicianList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    specialization: searchParams.get('specialization') || 'All',
    location: searchParams.get('location') || '',
    minRating: '',
    available: false,
    sort: 'rating',
  });

  const fetchTechnicians = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.specialization && filters.specialization !== 'All') params.set('specialization', filters.specialization);
      if (filters.location) params.set('location', filters.location);
      if (filters.minRating) params.set('minRating', filters.minRating);
      if (filters.available) params.set('available', 'true');
      if (filters.sort) params.set('sort', filters.sort);
      params.set('page', page);
      params.set('limit', 9);

      const { data } = await API.get(`/technicians?${params.toString()}`);
      setTechnicians(data.data || []);
      setPagination(data.pagination || { total: 0, page: 1, pages: 1 });
    } catch {
      setTechnicians([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTechnicians(1); }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ specialization: 'All', location: '', minRating: '', available: false, sort: 'rating' });
    setSearchParams({});
  };

  const hasActiveFilters = filters.specialization !== 'All' || filters.location || filters.minRating || filters.available;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT">Find Technicians</h1>
          <p className="text-gray-500 text-sm mt-1">{pagination.total} verified professionals available</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filters.sort}
            onChange={e => handleFilterChange('sort', e.target.value)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-400"
          >
            <option value="rating">Sort: Top Rated</option>
            <option value="price-low">Sort: Price Low→High</option>
            <option value="price-high">Sort: Price High→Low</option>
            <option value="experience">Sort: Experience</option>
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors border ${showFilters ? 'bg-primary-500 text-white border-primary-500' : 'border-gray-200 text-gray-700 hover:border-primary-400'}`}
          >
            <SlidersHorizontal size={15} />
            Filters
            {hasActiveFilters && <span className="w-2 h-2 bg-red-400 rounded-full" />}
          </button>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition-colors">
              <X size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        {showFilters && (
          <aside className="w-64 shrink-0 animate-slide-up">
            <div className="card p-5 space-y-5 sticky top-20">
              <h3 className="font-heading font-semibold text-dark-DEFAULT">Filters</h3>

              {/* Specialization */}
              <div>
                <label className="label">Specialization</label>
                <div className="space-y-1.5">
                  {SPECIALIZATIONS.map(s => (
                    <button
                      key={s}
                      onClick={() => handleFilterChange('specialization', s)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                        filters.specialization === s ? 'bg-primary-100 text-primary-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="label">Location</label>
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={filters.location}
                    onChange={e => handleFilterChange('location', e.target.value)}
                    placeholder="City or area"
                    className="input pl-9 text-sm"
                  />
                </div>
              </div>

              {/* Min Rating */}
              <div>
                <label className="label">Minimum Rating</label>
                <select
                  value={filters.minRating}
                  onChange={e => handleFilterChange('minRating', e.target.value)}
                  className="input text-sm"
                >
                  <option value="">Any Rating</option>
                  <option value="3">3+ Stars</option>
                  <option value="4">4+ Stars</option>
                  <option value="4.5">4.5+ Stars</option>
                </select>
              </div>

              {/* Available toggle */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">Available Only</label>
                <button
                  onClick={() => handleFilterChange('available', !filters.available)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${filters.available ? 'bg-primary-500' : 'bg-gray-200'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${filters.available ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center py-24"><LoadingSpinner size="lg" text="Finding technicians..." /></div>
          ) : technicians.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-heading font-semibold text-xl text-gray-700 mb-2">No technicians found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your filters or location</p>
              <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {technicians.map(tech => <TechnicianCard key={tech._id} technician={tech} />)}
              </div>
              <div className="mt-8">
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.pages}
                  onPageChange={(page) => fetchTechnicians(page)}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechnicianList;
