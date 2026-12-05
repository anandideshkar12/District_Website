const { Schema, model } = require('mongoose');

const ticketSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  desc: String,
}, { _id: false });

const eventSchema = new Schema({
  key: { type: String, required: true, unique: true, trim: true },   // e.g. 'glamup'
  order: { type: Number, default: 0 },
  title: { type: String, required: true },
  venue: String,
  dateLabel: String,
  image: String,
  price: Number,
  distance: String,
  about: String,
  things: { type: [[String]], default: [] },                         // [[icon, text], ...]
  tickets: { type: [ticketSchema], default: [] },
}, { timestamps: true });

module.exports = model('Event', eventSchema);
