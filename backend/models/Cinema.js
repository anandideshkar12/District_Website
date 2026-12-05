const { Schema, model } = require('mongoose');

const cinemaSchema = new Schema({
  name: { type: String, required: true, unique: true },
  order: { type: Number, default: 0 },
  address: String,
  distance: String,
  times: { type: [String], default: [] },
});

module.exports = model('Cinema', cinemaSchema);
