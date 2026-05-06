const Booking = require('../models/Booking');
const Technician = require('../models/Technician');
const Review = require('../models/Review');

// @desc  Create a new booking
// @route POST /api/bookings
// @access Private (user)
const createBooking = async (req, res) => {
  try {
    const { technicianId, serviceType, description, scheduledDate, address } = req.body;

    const technician = await Technician.findById(technicianId);
    if (!technician) return res.status(404).json({ success: false, message: 'Technician not found' });
    if (!technician.isAvailable) return res.status(400).json({ success: false, message: 'Technician is not available' });

    const totalCost = technician.hourlyRate * 2; // Estimate 2 hours

    const booking = await Booking.create({
      user: req.user._id,
      technician: technicianId,
      serviceType,
      description,
      scheduledDate,
      address,
      totalCost,
    });

    const populated = await booking.populate([
      { path: 'user', select: 'name email phone' },
      { path: 'technician', select: 'name specialization phone hourlyRate' },
    ]);

    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get user's bookings
// @route GET /api/bookings/my
// @access Private (user)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('technician', 'name specialization profileImage averageRating phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get technician's bookings
// @route GET /api/bookings/technician
// @access Private (technician)
const getTechnicianBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ technician: req.user._id })
      .populate('user', 'name email phone address')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Update booking status
// @route PUT /api/bookings/:id/status
// @access Private (technician or admin)
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    // Technicians can only update their own bookings
    if (req.user.role === 'technician' && booking.technician.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    booking.status = status;
    await booking.save();

    const populated = await booking.populate([
      { path: 'user', select: 'name email' },
      { path: 'technician', select: 'name specialization' },
    ]);

    res.json({ success: true, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Cancel a booking (user)
// @route PUT /api/bookings/:id/cancel
// @access Private (user)
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (booking.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Only pending bookings can be cancelled' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Submit review after completed booking
// @route POST /api/bookings/:id/review
// @access Private (user)
const submitReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (booking.status !== 'completed') {
      return res.status(400).json({ success: false, message: 'Can only review completed bookings' });
    }

    const existingReview = await Review.findOne({ booking: booking._id });
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this booking' });
    }

    const review = await Review.create({
      user: req.user._id,
      technician: booking.technician,
      booking: booking._id,
      rating,
      comment,
    });

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getTechnicianBookings, updateBookingStatus, cancelBooking, submitReview };
