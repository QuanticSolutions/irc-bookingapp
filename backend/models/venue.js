const mongoose = require('mongoose');

const VenueSchema = new mongoose.Schema({
  venue: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true }
});

module.exports = mongoose.model('Venue', VenueSchema);
