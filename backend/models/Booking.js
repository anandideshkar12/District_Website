const { Schema, model } = require('mongoose');

const ticketLineSchema = new Schema({
  ticketIndex: Number,
  name: String,
  price: Number,
  qty: Number,
}, { _id: false });

const bookingSchema = new Schema({
  bookingRef: { type: String, required: true, unique: true },
  type: { type: String, enum: ['movie', 'event'], required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', default: null, index: true }, // null = guest booking
  title: { type: String, required: true },
  totalAmount: { type: Number, required: true, min: 0 },
  ticketCount: { type: Number, required: true, min: 1 },

  // movie bookings
  movieKey: String,
  cinemaName: String,
  showTime: String,
  showKey: String,            // "movieKey|cinemaName|time"
  seats: [String],

  // event bookings
  eventKey: String,
  tickets: [ticketLineSchema],
}, { timestamps: true });

// Prevents double-booking: the same seat can only exist once per show.
// Enforced by MongoDB itself, so it holds even when two people book at the same instant.
bookingSchema.index(
  { showKey: 1, seats: 1 },
  { unique: true, partialFilterExpression: { type: 'movie' } }
);

module.exports = model('Booking', bookingSchema);
