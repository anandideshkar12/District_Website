const router = require('express').Router();
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const asyncHandler = require('../middleware/asyncHandler');
const { requireAuth } = require('../middleware/auth');
const User = require('../models/User');

const ALLOWED_CODES = ['+91', '+1'];   // same options as the country selector in the UI

// Same rules as validatePhoneNumber() in the browser.
function validatePhone(raw, code) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!ALLOWED_CODES.includes(code)) return { valid: false, message: 'Unsupported country code' };
  if (digits.length === 0) return { valid: false, message: 'Mobile number is required' };
  if (digits.length !== 10) return { valid: false, message: 'Mobile number should be exactly 10 digits' };
  if (code === '+91' && !/^[6-9]\d{9}$/.test(digits)) {
    return { valid: false, message: 'Enter a valid Indian mobile number starting with 6-9' };
  }
  return { valid: true, digits };
}

const publicUser = (u) => ({
  id: String(u._id),
  name: u.name,
  phone: u.phone,
  initial: (u.name || 'U').charAt(0).toUpperCase(),
});

const signToken = (u) =>
  jwt.sign({ sub: String(u._id) }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false,
  message: { message: 'Too many login attempts. Please try again later.' },
});

// NOTE: mirrors the current UI (phone number only, no OTP step). See README for adding real OTP.
router.post('/login', loginLimiter, asyncHandler(async (req, res) => {
  const { countryCode, phone } = req.body || {};
  if (typeof countryCode !== 'string' || (typeof phone !== 'string' && typeof phone !== 'number')) {
    return res.status(400).json({ message: 'Phone number is required' });
  }
  const check = validatePhone(phone, countryCode);
  if (!check.valid) return res.status(400).json({ message: check.message });

  const fullPhone = `${countryCode} ${check.digits}`;
  const user = await User.findOneAndUpdate(
    { phone: fullPhone },
    { $set: { lastLoginAt: new Date() }, $setOnInsert: { name: 'User' } },
    { new: true, upsert: true }
  );
  res.json({ token: signToken(user), user: publicUser(user) });
}));

router.get('/me', requireAuth, asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Account not found. Please log in again.' });
  res.json({ user: publicUser(user) });
}));

module.exports = router;
