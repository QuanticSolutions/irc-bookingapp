const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  event: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  start_time: { type: String, required: true },
  end_time: { type: String, required: true },
  amount: { type: Number, required: true },
  ref_code: { type: String },
  payment: { type: String, required: true }
});

module.exports = mongoose.model('Event', EventSchema);

