const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Technician = require('./models/Technician');
const Booking = require('./models/Booking');
const Review = require('./models/Review');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB Connected for seeding...');
};

const clearData = async () => {
  await User.deleteMany();
  await Technician.deleteMany();
  await Booking.deleteMany();
  await Review.deleteMany();
  console.log('🗑️  Cleared existing data');
};

const seed = async () => {
  await connectDB();
  await clearData();

  // Seed Admin
  const admin = await User.create({
    name: 'Admin FixItNow',
    email: 'admin@fixitnow.com',
    password: 'Admin@123',
    role: 'admin',
    phone: '+91-9000000000',
    address: 'FixItNow HQ, Mumbai',
  });
  console.log('✅ Admin created: admin@fixitnow.com / Admin@123');

  // Seed Sample Users
  const usersData = [
    { name: 'Rahul Sharma', email: 'rahul@example.com', password: 'User@1234', phone: '+91-9111111111', address: 'Andheri, Mumbai' },
    { name: 'Priya Patel', email: 'priya@example.com', password: 'User@1234', phone: '+91-9222222222', address: 'Bandra, Mumbai' },
    { name: 'Amit Singh', email: 'amit@example.com', password: 'User@1234', phone: '+91-9333333333', address: 'Powai, Mumbai' },
    { name: 'Sunita Rao', email: 'sunita@example.com', password: 'User@1234', phone: '+91-9444444444', address: 'Koramangala, Bangalore' },
    { name: 'Vikram Gupta', email: 'vikram@example.com', password: 'User@1234', phone: '+91-9555555555', address: 'Sector 18, Noida' },
  ];
  const users = [];
  for (const u of usersData) {
    const created = await User.create(u);
    users.push(created);
  }
  console.log(`✅ ${users.length} users created`);

  // Seed 10 Technicians
  const techniciansRaw = [
    { name: 'Rajan Plumber', email: 'rajan@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000001', specialization: 'Plumber', experience: 8, hourlyRate: 500, location: 'Mumbai', bio: 'Expert plumber with 8 years of experience in residential and commercial plumbing.', isVerified: true, isAvailable: true, averageRating: 4.8, totalReviews: 12 },
    { name: 'Suresh Electrician', email: 'suresh@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000002', specialization: 'Electrician', experience: 10, hourlyRate: 600, location: 'Mumbai', bio: 'Licensed electrician specialized in wiring, panel upgrades, and solar installations.', isVerified: true, isAvailable: true, averageRating: 4.9, totalReviews: 20 },
    { name: 'Mohan Carpenter', email: 'mohan@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000003', specialization: 'Carpenter', experience: 12, hourlyRate: 450, location: 'Delhi', bio: 'Custom furniture and carpentry solutions for homes and offices.', isVerified: true, isAvailable: true, averageRating: 4.7, totalReviews: 15 },
    { name: 'Deepak Painter', email: 'deepak@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000004', specialization: 'Painter', experience: 6, hourlyRate: 350, location: 'Bangalore', bio: 'Interior and exterior painting with premium quality paints and finishes.', isVerified: true, isAvailable: true, averageRating: 4.6, totalReviews: 10 },
    { name: 'Anil Cleaner', email: 'anil@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000005', specialization: 'Cleaner', experience: 4, hourlyRate: 300, location: 'Bangalore', bio: 'Professional home and office cleaning services with eco-friendly products.', isVerified: true, isAvailable: false, averageRating: 4.5, totalReviews: 8 },
    { name: 'Ramesh AC Tech', email: 'ramesh@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000006', specialization: 'AC Repair', experience: 7, hourlyRate: 550, location: 'Chennai', bio: 'Certified AC technician for all brands — installation, servicing, and repair.', isVerified: true, isAvailable: true, averageRating: 4.7, totalReviews: 18 },
    { name: 'Vijay Mason', email: 'vijay@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000007', specialization: 'Mason', experience: 15, hourlyRate: 400, location: 'Pune', bio: 'Expert mason for construction, renovation, and tiling work.', isVerified: true, isAvailable: true, averageRating: 4.4, totalReviews: 7 },
    { name: 'Kiran Welder', email: 'kiran@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000008', specialization: 'Welder', experience: 9, hourlyRate: 500, location: 'Hyderabad', bio: 'Skilled welder for gates, grills, railings, and metal fabrication.', isVerified: true, isAvailable: true, averageRating: 4.6, totalReviews: 9 },
    { name: 'Pradeep Pest Control', email: 'pradeep@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000009', specialization: 'Pest Control', experience: 5, hourlyRate: 700, location: 'Delhi', bio: 'Safe and effective pest control for homes, offices, and commercial spaces.', isVerified: true, isAvailable: true, averageRating: 4.8, totalReviews: 14 },
    { name: 'Naresh Locksmith', email: 'naresh@fixitnow.com', password: 'Tech@1234', phone: '+91-9600000010', specialization: 'Locksmith', experience: 6, hourlyRate: 450, location: 'Noida', bio: 'Expert locksmith for lock installation, repair, and emergency lockout services.', isVerified: false, isAvailable: true, averageRating: 0, totalReviews: 0 },
  ];

  // Hash passwords manually since insertMany skips pre-save hooks
  const technicianDocs = [];
  for (const t of techniciansRaw) {
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(t.password, salt);
    technicianDocs.push({ ...t, password: hashed });
  }
  const technicians = await Technician.insertMany(technicianDocs);
  console.log(`✅ ${technicians.length} technicians created`);

  // Seed 20 Bookings
  const statuses = ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'];
  const serviceTypes = ['Pipe Repair', 'Wiring Fix', 'Furniture Assembly', 'Wall Painting', 'Deep Cleaning', 'AC Service', 'Tile Work', 'Gate Welding', 'Termite Control', 'Lock Change'];

  const bookingsData = [];
  for (let i = 0; i < 20; i++) {
    const user = users[i % users.length];
    const tech = technicians[i % 9]; // Only verified technicians
    const status = statuses[i % statuses.length];
    const daysOffset = Math.floor(Math.random() * 30) - 15;
    const date = new Date();
    date.setDate(date.getDate() + daysOffset);

    bookingsData.push({
      user: user._id,
      technician: tech._id,
      serviceType: serviceTypes[i % serviceTypes.length],
      description: `Need ${serviceTypes[i % serviceTypes.length].toLowerCase()} done at my home.`,
      scheduledDate: date,
      status,
      address: user.address,
      totalCost: tech.hourlyRate * 2,
      createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
    });
  }
  const bookings = await Booking.insertMany(bookingsData);
  console.log(`✅ ${bookings.length} bookings created`);

  // Seed Reviews for completed bookings
  const completedBookings = bookings.filter(b => b.status === 'completed');
  const reviewsData = completedBookings.map((booking, idx) => ({
    user: booking.user,
    technician: booking.technician,
    booking: booking._id,
    rating: 4 + (idx % 2) * 0.5 >= 5 ? 5 : 4,
    comment: [
      'Excellent service! Very professional and punctual.',
      'Great work, very satisfied with the results.',
      'Highly recommend! Fixed everything quickly.',
      'Good work, arrived on time and did a thorough job.',
    ][idx % 4],
  }));
  if (reviewsData.length > 0) {
    await Review.insertMany(reviewsData);
    console.log(`✅ ${reviewsData.length} reviews created`);
  }

  console.log('\n🎉 Database seeded successfully!');
  console.log('📧 Admin: admin@fixitnow.com | 🔑 Password: Admin@123');
  console.log('📧 Test User: rahul@example.com | 🔑 Password: User@1234');
  console.log('📧 Test Technician: rajan@fixitnow.com | 🔑 Password: Tech@1234\n');

  process.exit(0);
};

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
