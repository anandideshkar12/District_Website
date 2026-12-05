require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.startsWith('replace-with')) {
  console.error('Set a real JWT_SECRET in backend/.env (see .env.example).');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ contentSecurityPolicy: false }));   // the site uses inline onclick handlers + CDN assets
app.use(cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim()) : true }));
app.use(express.json({ limit: '10kb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 600, standardHeaders: true, legacyHeaders: false }));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api', require('./routes/catalog'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

// Serve the website itself, so http://localhost:5000 shows the full site.
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

(async () => {
  await connectDB();
  // Build indexes before accepting traffic - the unique seat index is what prevents double-booking.
  await Promise.all([
    require('./models/Booking').init(),
    require('./models/User').init(),
    require('./models/Movie').init(),
    require('./models/Event').init(),
    require('./models/Cinema').init(),
    require('./models/Config').init(),
  ]);
  if (process.env.AUTO_SEED !== 'false' && (await require('./models/Movie').countDocuments()) === 0) {
    await require('./seed')();
  }
  app.listen(PORT, () => console.log(`District clone running at http://localhost:${PORT}`));
})().catch((err) => {
  console.error('Failed to start:', err.message);
  process.exit(1);
});
