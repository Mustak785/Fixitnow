import { useState, useEffect } from 'react';
import API from '../../api/axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { Users, Wrench, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';

const StatCard = ({ title, value, icon: Icon, color, sub }) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`w-13 h-13 p-3 rounded-2xl ${color}`}>
      <Icon size={24} className="text-white" />
    </div>
    <div>
      <p className="text-2xl font-bold text-dark-DEFAULT">{value}</p>
      <p className="text-xs text-gray-500 font-medium">{title}</p>
      {sub && <p className="text-xs text-green-500 font-semibold mt-0.5">{sub}</p>}
    </div>
  </div>
);

const AdminOverview = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/dashboard')
      .then(res => setData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center py-24"><LoadingSpinner size="lg" /></div>;
  if (!data) return null;

  const statusColors = {
    pending: '#F59E0B',
    confirmed: '#3B82F6',
    'in-progress': '#8B5CF6',
    completed: '#10B981',
    cancelled: '#EF4444',
  };

  const barData = (data.bookingsByStatus || []).map(item => ({
    name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
    count: item.count,
    fill: statusColors[item._id] || '#6B7280',
  }));

  const lineData = (() => {
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const found = (data.bookingsLast7Days || []).find(x => x._id === key);
      last7.push({ date: key.slice(5), bookings: found ? found.count : 0 });
    }
    return last7;
  })();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome to FixItNow admin panel</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={data.totalUsers} icon={Users} color="bg-blue-500" />
        <StatCard title="Technicians" value={data.totalTechnicians} icon={Wrench} color="bg-primary-500"
          sub={`${data.verifiedTechnicians} verified`} />
        <StatCard title="Total Bookings" value={data.totalBookings} icon={Calendar} color="bg-purple-500" />
        <StatCard title="Revenue" value={`₹${(data.revenue || 0).toLocaleString()}`} icon={DollarSign} color="bg-green-500" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-heading font-semibold text-dark-DEFAULT mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-primary-500" /> Bookings by Status
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" name="Bookings" radius={[6, 6, 0, 0]}>
                {barData.map((entry, i) => (
                  <rect key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-heading font-semibold text-dark-DEFAULT mb-4 flex items-center gap-2">
            <Clock size={18} className="text-primary-500" /> Bookings Last 7 Days
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Line type="monotone" dataKey="bookings" stroke="#FF6B35" strokeWidth={2.5} dot={{ fill: '#FF6B35', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-heading font-semibold text-dark-DEFAULT">Recent Bookings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <tr>
                {['User', 'Technician', 'Service', 'Date', 'Cost', 'Status'].map(h => (
                  <th key={h} className="px-5 py-3 text-left font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {(data.recentBookings || []).map(b => (
                <tr key={b._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 font-medium text-gray-800">{b.user?.name}</td>
                  <td className="px-5 py-3 text-gray-600">{b.technician?.name}</td>
                  <td className="px-5 py-3 text-gray-600">{b.serviceType}</td>
                  <td className="px-5 py-3 text-gray-500">{new Date(b.scheduledDate).toLocaleDateString()}</td>
                  <td className="px-5 py-3 font-semibold text-dark-DEFAULT">₹{b.totalCost}</td>
                  <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
