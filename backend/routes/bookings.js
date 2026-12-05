const router = require('express').Router();
const crypto = require('crypto');
const asyncHandler = require('../middleware/asyncHandler');
const { optionalAuth, requireAuth } = require('../middleware/auth');
const Booking = require('../models/Booking');
const Movie = require('../models/Movie');
const Event = require('../models/Event');
const Cinema = require('../models/Cinema');
const { BASE_OCCUPIED, MAX_SEATS_PER_BOOKING, isValidSeat, seatPrice } = require('../config/seats');

const MAX_QTY_PER_TICKET_TYPE = 10;   // same cap as the ticket stepper in the UI
const isStr = (v) => typeof v === 'string' && v.length > 0 && v.length < 200;   // blocks NoSQL operator objects
const showKeyOf = (movieKey, cinemaName, time) => `${movieKey}|${cinemaName}|${time}`;
const newRef = () => 'DST' + crypto.randomBytes(4).toString('hex').toUpperCase();

const serialize = (b) => ({
  bookingRef: b.bookingRef,
  type: b.type,
  title: b.title,
  totalAmount: b.totalAmount,
  ticketCount: b.ticketCount,
  cinemaName: b.cinemaName,
  time: b.showTime,
  seats: b.seats,
  tickets: b.tickets,
  createdAt: b.createdAt,
});

// Seats already taken for one show (built-in "sold" seats + real bookings).
router.get('/seats', asyncHandler(async (req, res) => {
  const { movieKey, cinemaName, time } = req.query;
  if (![movieKey, cinemaName, time].every(isStr)) {
    return res.status(400).json({ message: 'movieKey, cinemaName and time are required' });
  }
  const booked = await Booking.find({ showKey: showKeyOf(movieKey, cinemaName, time) }, { seats: 1 }).lean();
  const occupied = [...new Set([...BASE_OCCUPIED, ...booked.flatMap((b) => b.seats)])];
  res.set('Cache-Control', 'no-store');
  res.json({ occupied });
}));

router.post('/movie', optionalAuth, asyncHandler(async (req, res) => {
  const { movieKey, cinemaName, time, seats } = req.body || {};
  if (![movieKey, cinemaName, time].every(isStr)) {
    return res.status(400).json({ message: 'Movie, cinema and showtime are required.' });
  }
  if (!Array.isArray(seats) || seats.length < 1 || seats.length > MAX_SEATS_PER_BOOKING || !seats.every(isStr)) {
    return res.status(400).json({ message: `Select between 1 and ${MAX_SEATS_PER_BOOKING} seats.` });
  }
  const uniqueSeats = [...new Set(seats)];
  if (uniqueSeats.length !== seats.length || !uniqueSeats.every(isValidSeat)) {
    return res.status(400).json({ message: 'Invalid seat selection.' });
  }

  const [movie, cinema] = await Promise.all([
    Movie.findOne({ key: movieKey }).lean(),
    Cinema.findOne({ name: cinemaName }).lean(),
  ]);
  if (!movie) return res.status(404).json({ message: 'Movie not found.' });
  if (!cinema || !cinema.times.includes(time)) {
    return res.status(400).json({ message: 'That cinema or showtime does not exist.' });
  }

  const conflicts = uniqueSeats.filter((s) => BASE_OCCUPIED.includes(s));
  if (conflicts.length) {
    return res.status(409).json({ message: `Seat ${conflicts.join(', ')} is already taken.`, conflicts });
  }

  try {
    const booking = await Booking.create({
      bookingRef: newRef(),
      type: 'movie',
      user: req.userId || null,
      title: movie.title,
      movieKey, cinemaName, showTime: time,
      showKey: showKeyOf(movieKey, cinemaName, time),
      seats: uniqueSeats,
      ticketCount: uniqueSeats.length,
      totalAmount: uniqueSeats.reduce((sum, s) => sum + seatPrice(s), 0),   // price is always computed on the server
    });
    res.status(201).json({ booking: serialize(booking) });
  } catch (err) {
    if (err.code === 11000) {   // unique index hit: someone booked one of these seats a moment ago
      return res.status(409).json({ message: 'Sorry, one or more of those seats were just booked by someone else. Please pick different seats.' });
    }
    throw err;
  }
}));

router.post('/event', optionalAuth, asyncHandler(async (req, res) => {
  const { eventKey, tickets } = req.body || {};
  if (!isStr(eventKey) || !Array.isArray(tickets) || tickets.length > 20) {
    return res.status(400).json({ message: 'Event and tickets are required.' });
  }
  const event = await Event.findOne({ key: eventKey }).lean();
  if (!event) return res.status(404).json({ message: 'Event not found.' });

  const seen = new Set();
  const lines = [];
  for (const t of tickets) {
    const index = t && t.index, qty = t && t.qty;
    if (!Number.isInteger(index) || index < 0 || index >= event.tickets.length || seen.has(index) ||
        !Number.isInteger(qty) || qty < 0 || qty > MAX_QTY_PER_TICKET_TYPE) {
      return res.status(400).json({ message: 'Invalid ticket selection.' });
    }
    seen.add(index);
    if (qty > 0) {
      const def = event.tickets[index];
      lines.push({ ticketIndex: index, name: def.name, price: def.price, qty });
    }
  }
  if (!lines.length) return res.status(400).json({ message: 'Select at least one ticket.' });

  const booking = await Booking.create({
    bookingRef: newRef(),
    type: 'event',
    user: req.userId || null,
    title: event.title,
    eventKey,
    tickets: lines,
    ticketCount: lines.reduce((n, l) => n + l.qty, 0),
    totalAmount: lines.reduce((sum, l) => sum + l.price * l.qty, 0),   // price is always computed on the server
  });
  res.status(201).json({ booking: serialize(booking) });
}));

router.get('/me', requireAuth, asyncHandler(async (req, res) => {
  const list = await Booking.find({ user: req.userId }).sort({ createdAt: -1 }).limit(50).lean();
  res.json({ bookings: list.map(serialize) });
}));

module.exports = router;
