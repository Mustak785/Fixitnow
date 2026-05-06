import { useState, useEffect } from 'react';
import API from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import Pagination from '../../components/Pagination';
import { toast } from 'react-toastify';

const STATUS_OPTIONS = ['All', 'pending', 'confirmed', 'in-progress', 'completed', 'cancelled'];

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [updatingId, setUpdatingId] = useState(null);

  const fetchBookings = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 10 });
      if (statusFilter !== 'All') params.set('status', statusFilter);
      const { data } = await API.get(`/admin/bookings?${params}`);
      setBookings(data.data || []);
      setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
    } catch { }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchBookings(1); }, [statusFilter]);

  const handleStatusChange = async (bookingId, status) => {
    setUpdatingId(bookingId);
    try {
      await API.put(`/admin/bookings/${bookingId}/status`, { status });
      toast.success('Status updated');
      fetchBookings(pagination.page);
    } catch { toast.error('Update failed'); }
    finally { setUpdatingId(null); }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h2 className="font-heading font-bold text-xl text-dark-DEFAULT">Bookings Management</h2>
        <p className="text-gray-500 text-sm">{pagination.total} total bookings</p>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
              statusFilter === s
                ? 'bg-primary-500 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-400'
            }`}
          >
            {s}
          </button>
        ))}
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
                  {['User', 'Technician', 'Service', 'Date', 'Address', 'Cost', 'Status', 'Update'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.length === 0 ? (
                  <tr><td colSpan={8} className="py-16 text-center text-gray-400">No bookings found</td></tr>
                ) : bookings.map(b => (
                  <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800">{b.user?.name}</td>
                    <td className="px-4 py-3 text-gray-600">{b.technician?.name}</td>
                    <td className="px-4 py-3 text-gray-600">{b.serviceType}</td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{new Date(b.scheduledDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-gray-400 max-w-xs truncate text-xs">{b.address}</td>
                    <td className="px-4 py-3 font-semibold text-dark-DEFAULT">₹{b.totalCost}</td>
                    <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                    <td className="px-4 py-3">
                      <select
                        value={b.status}
                        onChange={e => handleStatusChange(b._id, e.target.value)}
                        disabled={updatingId === b._id}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-400 disabled:opacity-50"
                      >
                        {['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination currentPage={pagination.page} totalPages={pagination.pages} onPageChange={fetchBookings} />
    </div>
  );
};

export default AdminBookings;
