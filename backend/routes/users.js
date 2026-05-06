const express = require('express');
const router = express.Router();
const { getDashboard, updateProfile } = require('../controllers/userController');
const { protect, userOnly } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, userOnly, getDashboard);
router.put('/profile', protect, userOnly, updateProfile);

module.exports = router;
