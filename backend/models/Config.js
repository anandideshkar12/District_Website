const { Schema, model } = require('mongoose');

// Small key/value store for site-wide content (banner carousel, seat categories).
const configSchema = new Schema({
  key: { type: String, required: true, unique: true },
  value: Schema.Types.Mixed,
});

module.exports = model('Config', configSchema);
