const Technician = require('../models/Technician');
const Review = require('../models/Review');

// @desc  Get all technicians (with filters, sort, pagination)
// @route GET /api/technicians
// @access Public
const getAllTechnicians = async (req, res) => {
  try {
    const { specialization, location, minRating, available, sort, page = 1, limit = 9 } = req.query;

    const query = { isVerified: true };

    if (specialization && specialization !== 'All') query.specialization = specialization;
    if (location) query.location = { $regex: location, $options: 'i' };
    if (available === 'true') query.isAvailable = true;
    if (minRating) query.averageRating = { $gte: parseFloat(minRating) };

    let sortOption = { createdAt: -1 };
    if (sort === 'rating') sortOption = { averageRating: -1 };
    if (sort === 'price-low') sortOption = { hourlyRate: 1 };
    if (sort === 'price-high') sortOption = { hourlyRate: -1 };
    if (sort === 'experience') sortOption = { experience: -1 };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Technician.countDocuments(query);
    const technicians = await Technician.find(query)
      .select('-password')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: technicians,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get single technician with reviews
// @route GET /api/technicians/:id
// @access Public
const getTechnicianById = async (req, res) => {
  try {
    const technician = await Technician.findById(req.params.id).select('-password');
    if (!technician) {
      return res.status(404).json({ success: false, message: 'Technician not found' });
    }

    const reviews = await Review.find({ technician: req.params.id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: { technician, reviews } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Update technician profile
// @route PUT /api/technicians/profile
// @access Private (technician)
const updateProfile = async (req, res) => {
  try {
    const { name, phone, specialization, experience, hourlyRate, location, bio, isAvailable } = req.body;
    const profileImage = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updateData = { name, phone, specialization, experience, hourlyRate, location, bio, isAvailable };
    if (profileImage) updateData.profileImage = profileImage;

    const technician = await Technician.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, data: technician });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllTechnicians, getTechnicianById, updateProfile };
