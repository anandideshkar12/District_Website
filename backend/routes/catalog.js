const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const Movie = require('../models/Movie');
const Event = require('../models/Event');
const Cinema = require('../models/Cinema');
const Config = require('../models/Config');
const { SEAT_PRICING } = require('../config/seats');

// Remove Mongo/internal fields so the browser gets exactly the shapes it already uses.
const strip = ({ _id, __v, order, createdAt, updatedAt, ...rest }) => rest;
const toMap = (docs) => Object.fromEntries(docs.map((d) => {
  const { key, ...rest } = strip(d);
  return [key, rest];
}));

// Everything the front end needs on page load, in one request.
router.get('/bootstrap', asyncHandler(async (req, res) => {
  const [movies, events, cinemas, configs] = await Promise.all([
    Movie.find().sort({ order: 1 }).lean(),
    Event.find().sort({ order: 1 }).lean(),
    Cinema.find().sort({ order: 1 }).lean(),
    Config.find().lean(),
  ]);
  const cfg = Object.fromEntries(configs.map((c) => [c.key, c.value]));
  res.set('Cache-Control', 'public, max-age=60');
  res.json({
    movies: toMap(movies),
    events: toMap(events),
    cinemas: cinemas.map(strip),
    seatCategories: cfg.seatCategories || [],
    banner: cfg.banner || null,
    seatPricing: SEAT_PRICING,
  });
}));

router.get('/movies', asyncHandler(async (req, res) => {
  res.json(toMap(await Movie.find().sort({ order: 1 }).lean()));
}));
router.get('/movies/:key', asyncHandler(async (req, res) => {
  const m = await Movie.findOne({ key: String(req.params.key) }).lean();
  if (!m) return res.status(404).json({ message: 'Movie not found' });
  const { key, ...rest } = strip(m);
  res.json({ key, ...rest });
}));
router.get('/events', asyncHandler(async (req, res) => {
  res.json(toMap(await Event.find().sort({ order: 1 }).lean()));
}));
router.get('/events/:key', asyncHandler(async (req, res) => {
  const e = await Event.findOne({ key: String(req.params.key) }).lean();
  if (!e) return res.status(404).json({ message: 'Event not found' });
  const { key, ...rest } = strip(e);
  res.json({ key, ...rest });
}));

module.exports = router;
