const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getAllUsers,
  deleteUser,
  getAllTechnicians,
  verifyTechnician,
  deleteTechnician,
  getAllBookings,
  updateBookingStatus,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.use(protect, adminMiddleware);

router.get('/dashboard', getDashboard);

router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

router.get('/technicians', getAllTechnicians);
router.put('/technicians/:id/verify', verifyTechnician);
router.delete('/technicians/:id', deleteTechnician);

router.get('/bookings', getAllBookings);
router.put('/bookings/:id/status', updateBookingStatus);

module.exports = router;
