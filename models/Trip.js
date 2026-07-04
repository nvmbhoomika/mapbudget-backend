const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  city: { type: String, required: true },
  people: { type: Number, required: true },
  days: { type: String, required: true },
  activity: { type: String, required: true },
  package: { type: String, required: true, enum: ["Budget", "Comfort", "Luxury"] },
  groupCost: { type: Number, required: true },
  perPerson: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Trip", tripSchema);
