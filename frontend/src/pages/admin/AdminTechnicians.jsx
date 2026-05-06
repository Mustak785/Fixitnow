import { useState, useEffect } from 'react';
import API from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';
import StarRating from '../../components/StarRating';
import { toast } from 'react-toastify';
import { Search, CheckCircle, XCircle, Trash2 } from 'lucide-react';

const SPECIALIZATIONS = ['All', 'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'AC Repair', 'Mason', 'Welder', 'Pest Control', 'Locksmith'];

const AdminTechnicians = () => {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('All');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const fetchTechnicians = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 10 });
      if (search) params.set('search', search);
      if (specialization !== 'All') params.set('specialization', specialization);
      const { data } = await API.get(`/admin/technicians?${params}`);
      setTechnicians(data.data || []);
      setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => {
    const t = setTimeout(() => fetchTechnicians(1), 300);
    return () => clearTimeout(t);
  }, [search, specialization]);

  const handleVerify = async (id, currentStatus) => {
    try {
      const { data } = await API.put(`/admin/technicians/${id}/verify`);
      toast.success(data.message);
      fetchTechnicians(pagination.page);
    } catch { toast.error('Action failed'); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete technician "${name}"?`)) return;
    try {
      await API.delete(`/admin/technicians/${id}`);
      toast.success('Technician deleted');
      fetchTechnicians(pagination.page);
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="font-heading font-bold text-xl text-dark-DEFAULT">Technicians Management</h2>
        <p className="text-gray-500 text-sm">{pagination.total} registered technicians</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
        </div>
        <select
          value={specialization}
          onChange={e => setSpecialization(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
        >
          {SPECIALIZATIONS.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><LoadingSpinner size="lg" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                <tr>
                  {['Technician', 'Specialization', 'Location', 'Rate', 'Rating', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-3 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {technicians.length === 0 ? (
                  <tr><td colSpan={7} className="py-16 text-center text-gray-400">No technicians found</td></tr>
                ) : technicians.map(t => (
                  <tr key={t._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-sm">
                          {t.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{t.name}</p>
                          <p className="text-xs text-gray-400">{t.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs bg-primary-50 text-primary-700 font-semibold px-2 py-1 rounded-full">{t.specialization}</span>
                    </td>
                    <td className="px-5 py-3 text-gray-500">{t.location || '—'}</td>
                    <td className="px-5 py-3 text-gray-600 font-medium">₹{t.hourlyRate}/hr</td>
                    <td className="px-5 py-3"><StarRating rating={t.averageRating} size="sm" showCount totalReviews={t.totalReviews} /></td>
                    <td className="px-5 py-3">
                      {t.isVerified ? (
                        <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">
                          <CheckCircle size={11} /> Verified
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded-full w-fit">
                          <XCircle size={11} /> Pending
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleVerify(t._id, t.isVerified)}
                          className={`text-xs px-2.5 py-1.5 rounded-lg font-semibold transition-colors ${
                            t.isVerified
                              ? 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100'
                              : 'bg-green-50 text-green-600 hover:bg-green-100'
                          }`}
                        >
                          {t.isVerified ? 'Unverify' : 'Verify'}
                        </button>
                        <button
                          onClick={() => handleDelete(t._id, t.name)}
                          className="flex items-center gap-1 text-xs text-red-500 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination currentPage={pagination.page} totalPages={pagination.pages} onPageChange={fetchTechnicians} />
    </div>
  );
};

export default AdminTechnicians;
