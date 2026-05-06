const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getTechnicianBookings,
  updateBookingStatus,
  cancelBooking,
  submitReview,
} = require('../controllers/bookingController');
const { protect, userOnly, technicianOnly } = require('../middleware/authMiddleware');

router.post('/', protect, userOnly, createBooking);
router.get('/my', protect, userOnly, getMyBookings);
router.get('/technician', protect, technicianOnly, getTechnicianBookings);
router.put('/:id/status', protect, updateBookingStatus);
router.put('/:id/cancel', protect, userOnly, cancelBooking);
router.post('/:id/review', protect, userOnly, submitReview);

module.exports = router;
