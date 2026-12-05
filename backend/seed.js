// Loads the demo catalogue (movies, events, cinemas, banner) into MongoDB.
//   npm run seed         -> upsert (safe to re-run, never touches users or bookings)
//   npm run seed:fresh   -> wipe catalogue collections first, then insert
require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const Event = require('./models/Event');
const Cinema = require('./models/Cinema');
const Config = require('./models/Config');
const data = require('./seed-data.json');

async function seedCatalog({ fresh = false } = {}) {
  if (fresh) await Promise.all([Movie.deleteMany({}), Event.deleteMany({}), Cinema.deleteMany({}), Config.deleteMany({})]);

  await Movie.bulkWrite(data.movies.map((m) => ({ updateOne: { filter: { key: m.key }, update: { $set: m }, upsert: true } })));
  await Event.bulkWrite(data.events.map((e) => ({ updateOne: { filter: { key: e.key }, update: { $set: e }, upsert: true } })));
  await Cinema.bulkWrite(data.cinemas.map((c) => ({ updateOne: { filter: { name: c.name }, update: { $set: c }, upsert: true } })));
  await Config.bulkWrite(Object.entries(data.config).map(([key, value]) => ({
    updateOne: { filter: { key }, update: { $set: { key, value } }, upsert: true },
  })));
  console.log(`Seeded: ${data.movies.length} movies, ${data.events.length} events, ${data.cinemas.length} cinemas`);
}

module.exports = seedCatalog;

if (require.main === module) {
  (async () => {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/district_clone', { serverSelectionTimeoutMS: 8000 });
    await seedCatalog({ fresh: process.argv.includes('--fresh') });
    await mongoose.disconnect();
  })().catch((e) => { console.error(e); process.exit(1); });
}
