const User = require('../models/User');
const Booking = require('../models/Booking');

// @desc  Get user dashboard stats
// @route GET /api/users/dashboard
// @access Private (user)
const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalBookings = await Booking.countDocuments({ user: userId });
    const pending = await Booking.countDocuments({ user: userId, status: 'pending' });
    const confirmed = await Booking.countDocuments({ user: userId, status: 'confirmed' });
    const inProgress = await Booking.countDocuments({ user: userId, status: 'in-progress' });
    const completed = await Booking.countDocuments({ user: userId, status: 'completed' });
    const cancelled = await Booking.countDocuments({ user: userId, status: 'cancelled' });

    const recentBookings = await Booking.find({ user: userId })
      .populate('technician', 'name specialization profileImage averageRating')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        stats: { totalBookings, pending, confirmed, inProgress, completed, cancelled },
        recentBookings,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Update user profile
// @route PUT /api/users/profile
// @access Private (user)
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, address },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboard, updateProfile };
