const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const technicianSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: [true, 'Password is required'], minlength: 6 },
    role: { type: String, default: 'technician' },
    phone: { type: String, trim: true },
    specialization: {
      type: String,
      required: [true, 'Specialization is required'],
      enum: ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'AC Repair', 'Mason', 'Welder', 'Pest Control', 'Locksmith'],
    },
    experience: { type: Number, default: 0 },
    hourlyRate: { type: Number, default: 0 },
    location: { type: String, trim: true },
    bio: { type: String },
    profileImage: { type: String, default: '' },
    isAvailable: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: false },
    averageRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Hash password before saving
technicianSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
technicianSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Technician', technicianSchema);
