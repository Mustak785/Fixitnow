const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Technician = require('../models/Technician');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Try finding in User first, then Technician
    let user = await User.findById(decoded.id).select('-password');
    if (!user) {
      user = await Technician.findById(decoded.id).select('-password');
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
  }
};

const userOnly = (req, res, next) => {
  if (req.user && req.user.role === 'user') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Access denied: users only' });
  }
};

const technicianOnly = (req, res, next) => {
  if (req.user && req.user.role === 'technician') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Access denied: technicians only' });
  }
};

module.exports = { protect, userOnly, technicianOnly };
