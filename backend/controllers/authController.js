const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Technician = require('../models/Technician');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc  Register a new user
// @route POST /api/auth/register
// @access Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const user = await User.create({ name, email, password, phone, address });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Register a new technician
// @route POST /api/technicians/register
// @access Public
const registerTechnician = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, experience, hourlyRate, location, bio } = req.body;

    const existingTech = await Technician.findOne({ email });
    if (existingTech) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const technician = await Technician.create({
      name, email, password, phone, specialization,
      experience, hourlyRate, location, bio,
    });

    const token = generateToken(technician._id);

    res.status(201).json({
      success: true,
      data: {
        _id: technician._id,
        name: technician.name,
        email: technician.email,
        role: technician.role,
        specialization: technician.specialization,
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Login user/technician/admin
// @route POST /api/auth/login
// @access Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check User (includes admin)
    let account = await User.findOne({ email });
    if (account) {
      const isMatch = await account.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      const token = generateToken(account._id);
      return res.json({
        success: true,
        data: {
          _id: account._id,
          name: account.name,
          email: account.email,
          role: account.role,
          phone: account.phone,
          address: account.address,
          token,
        },
      });
    }

    // Check Technician
    account = await Technician.findOne({ email });
    if (account) {
      const isMatch = await account.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      const token = generateToken(account._id);
      return res.json({
        success: true,
        data: {
          _id: account._id,
          name: account.name,
          email: account.email,
          role: account.role,
          specialization: account.specialization,
          isVerified: account.isVerified,
          profileImage: account.profileImage,
          token,
        },
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get current logged-in user/technician
// @route GET /api/auth/me
// @access Private
const getMe = async (req, res) => {
  res.json({ success: true, data: req.user });
};

module.exports = { registerUser, registerTechnician, login, getMe };
