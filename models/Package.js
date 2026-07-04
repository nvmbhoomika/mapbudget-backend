const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  value: { type: String, required: true, unique: true, enum: ["Budget", "Comfort", "Luxury"] },
  name: { type: String, required: true },
  groupCost: { type: Number, required: true },
  description: { type: String }
});

module.exports = mongoose.model("Package", packageSchema);
