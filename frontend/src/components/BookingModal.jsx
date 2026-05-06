import { useState } from 'react';
import { X, Calendar, MapPin, Wrench, FileText } from 'lucide-react';
import API from '../api/axios';
import { toast } from 'react-toastify';
import LoadingSpinner from './LoadingSpinner';

const SERVICE_TYPES = ['Pipe Repair', 'Wiring Fix', 'Furniture Assembly', 'Wall Painting', 'Deep Cleaning', 'AC Service', 'Tile Work', 'Gate Welding', 'Termite Control', 'Lock Change', 'Other'];

const BookingModal = ({ technician, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    serviceType: '',
    description: '',
    scheduledDate: '',
    address: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.serviceType || !form.scheduledDate || !form.address) {
      toast.error('Please fill all required fields');
      return;
    }

    const scheduledDateTime = new Date(form.scheduledDate);
    if (scheduledDateTime < new Date()) {
      toast.error('Please select a future date');
      return;
    }

    setLoading(true);
    try {
      const { data } = await API.post('/bookings', {
        technicianId: technician._id,
        ...form,
      });
      toast.success('Booking created successfully! 🎉');
      onSuccess?.(data.data);
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="font-heading font-bold text-xl text-dark-DEFAULT">Book Service</h2>
            <p className="text-sm text-gray-500 mt-0.5">with {technician.name} · {technician.specialization}</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Cost preview */}
        <div className="mx-6 mt-4 p-3 bg-primary-50 rounded-xl flex items-center justify-between">
          <span className="text-sm text-primary-700 font-medium">Estimated Cost (2 hrs)</span>
          <span className="font-bold text-primary-600">₹{technician.hourlyRate * 2}</span>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Service Type */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><Wrench size={13} /> Service Type *</span>
            </label>
            <select name="serviceType" value={form.serviceType} onChange={handleChange} className="input" required>
              <option value="">Select service type</option>
              {SERVICE_TYPES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><FileText size={13} /> Description</span>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the issue or work needed..."
              rows={3}
              className="input resize-none"
            />
          </div>

          {/* Date */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><Calendar size={13} /> Preferred Date *</span>
            </label>
            <input type="date" name="scheduledDate" value={form.scheduledDate} onChange={handleChange} min={minDateStr} className="input" required />
          </div>

          {/* Address */}
          <div>
            <label className="label">
              <span className="flex items-center gap-1.5"><MapPin size={13} /> Service Address *</span>
            </label>
            <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="Enter your full address" className="input" required />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
              {loading ? <LoadingSpinner size="sm" /> : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
