const { Schema, model } = require('mongoose');

const movieSchema = new Schema({
  key: { type: String, required: true, unique: true, trim: true },   // e.g. 'main-vaapas'
  order: { type: Number, default: 0 },
  title: { type: String, required: true },
  year: Number,
  cert: String,
  duration: String,
  lang: String,
  genre: String,
  poster: String,
  desc: String,
}, { timestamps: true });

module.exports = model('Movie', movieSchema);
