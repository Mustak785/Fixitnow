import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone, MapPin, Wrench, Briefcase, DollarSign, FileText, Eye, EyeOff } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const SPECIALIZATIONS = ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'AC Repair', 'Mason', 'Welder', 'Pest Control', 'Locksmith'];

const Register = () => {
  const { register, registerTechnician, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [role, setRole] = useState(searchParams.get('role') === 'technician' ? 'technician' : 'user');
  const [showPwd, setShowPwd] = useState(false);

  const [userForm, setUserForm] = useState({ name: '', email: '', password: '', phone: '', address: '' });
  const [techForm, setTechForm] = useState({ name: '', email: '', password: '', phone: '', specialization: '', experience: '', hourlyRate: '', location: '', bio: '' });

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(userForm);
      navigate('/dashboard');
    } catch {}
  };

  const handleTechSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerTechnician(techForm);
      navigate('/technician-dashboard');
    } catch {}
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-lg">
        <div className="card p-8 animate-slide-up">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-primary-200">
              <Wrench size={24} className="text-white" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-dark-DEFAULT">Create Account</h1>
            <p className="text-gray-500 text-sm mt-1">Join FixItNow today</p>
          </div>

          {/* Tab Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => setRole('user')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${role === 'user' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'}`}
            >
              Homeowner
            </button>
            <button
              onClick={() => setRole('technician')}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${role === 'technician' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'}`}
            >
              Technician
            </button>
          </div>

          {/* User Form */}
          {role === 'user' && (
            <form onSubmit={handleUserSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="label">Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" value={userForm.name} onChange={e => setUserForm({ ...userForm, name: e.target.value })} placeholder="John Doe" className="input pl-10" required />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="label">Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="email" value={userForm.email} onChange={e => setUserForm({ ...userForm, email: e.target.value })} placeholder="you@example.com" className="input pl-10" required />
                  </div>
                </div>
                <div>
                  <label className="label">Phone</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="tel" value={userForm.phone} onChange={e => setUserForm({ ...userForm, phone: e.target.value })} placeholder="+91-XXXXXXXXXX" className="input pl-10" />
                  </div>
                </div>
                <div>
                  <label className="label">Address</label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" value={userForm.address} onChange={e => setUserForm({ ...userForm, address: e.target.value })} placeholder="City, State" className="input pl-10" />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="label">Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={showPwd ? 'text' : 'password'} value={userForm.password} onChange={e => setUserForm({ ...userForm, password: e.target.value })} placeholder="Min 6 characters" className="input pl-10 pr-10" required minLength={6} />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full btn-primary py-3 flex items-center justify-center gap-2 mt-2">
                {loading ? <LoadingSpinner size="sm" /> : 'Create Account'}
              </button>
            </form>
          )}

          {/* Technician Form */}
          {role === 'technician' && (
            <form onSubmit={handleTechSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="label">Full Name</label>
                  <div className="relative">
                    <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" value={techForm.name} onChange={e => setTechForm({ ...techForm, name: e.target.value })} placeholder="Your name" className="input pl-10" required />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="label">Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="email" value={techForm.email} onChange={e => setTechForm({ ...techForm, email: e.target.value })} placeholder="you@example.com" className="input pl-10" required />
                  </div>
                </div>
                <div>
                  <label className="label">Specialization</label>
                  <div className="relative">
                    <Briefcase size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select value={techForm.specialization} onChange={e => setTechForm({ ...techForm, specialization: e.target.value })} className="input pl-10" required>
                      <option value="">Select...</option>
                      {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label">Experience (years)</label>
                  <div className="relative">
                    <Briefcase size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="number" value={techForm.experience} onChange={e => setTechForm({ ...techForm, experience: e.target.value })} placeholder="5" className="input pl-10" min={0} />
                  </div>
                </div>
                <div>
                  <label className="label">Hourly Rate (₹)</label>
                  <div className="relative">
                    <DollarSign size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="number" value={techForm.hourlyRate} onChange={e => setTechForm({ ...techForm, hourlyRate: e.target.value })} placeholder="500" className="input pl-10" min={0} />
                  </div>
                </div>
                <div>
                  <label className="label">Location</label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" value={techForm.location} onChange={e => setTechForm({ ...techForm, location: e.target.value })} placeholder="City" className="input pl-10" />
                  </div>
                </div>
                <div>
                  <label className="label">Phone</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="tel" value={techForm.phone} onChange={e => setTechForm({ ...techForm, phone: e.target.value })} placeholder="+91-XXXXXXXXXX" className="input pl-10" />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="label">Bio</label>
                  <div className="relative">
                    <FileText size={15} className="absolute left-3.5 top-3.5 text-gray-400" />
                    <textarea value={techForm.bio} onChange={e => setTechForm({ ...techForm, bio: e.target.value })} placeholder="Brief description of your expertise..." rows={2} className="input pl-10 resize-none" />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="label">Password</label>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={showPwd ? 'text' : 'password'} value={techForm.password} onChange={e => setTechForm({ ...techForm, password: e.target.value })} placeholder="Min 6 characters" className="input pl-10 pr-10" required minLength={6} />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-400 bg-yellow-50 border border-yellow-100 rounded-xl p-3">
                ⚠️ Your account will need admin verification before appearing in search results.
              </div>
              <button type="submit" disabled={loading} className="w-full btn-primary py-3 flex items-center justify-center gap-2">
                {loading ? <LoadingSpinner size="sm" /> : 'Register as Technician'}
              </button>
            </form>
          )}

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 font-semibold hover:text-primary-600">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
