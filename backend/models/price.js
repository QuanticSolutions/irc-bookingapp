const mongoose = require('mongoose');

const PricingTierSchema = new mongoose.Schema({
  addon: { type: String, required: true },
  price: { type: Number, required: true }
});

module.exports = mongoose.model('PricingTier', PriceTierSchema);
