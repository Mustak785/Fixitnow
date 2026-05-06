const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getAllTechnicians, getTechnicianById, updateProfile } = require('../controllers/technicianController');
const { registerTechnician } = require('../controllers/authController');
const { protect, technicianOnly } = require('../middleware/authMiddleware');

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `tech-${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    if (allowed.test(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

router.get('/', getAllTechnicians);
router.get('/:id', getTechnicianById);
router.post('/register', registerTechnician);
router.put('/profile', protect, technicianOnly, upload.single('profileImage'), updateProfile);

module.exports = router;
