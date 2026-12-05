const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  phone: { type: String, required: true, unique: true },   // stored as "+91 9876543210"
  name: { type: String, default: 'User' },
  lastLoginAt: Date,
}, { timestamps: true });

module.exports = model('User', userSchema);
