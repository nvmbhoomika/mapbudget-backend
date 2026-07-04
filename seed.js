require("dotenv").config();
const mongoose = require("mongoose");
const Package = require("./models/Package");

const packages = [
  {
    value: "Budget",
    name: "Budget Backpacker",
    groupCost: 12000,
    description: "HRTC buses, hostel dorms, budget food."
  },
  {
    value: "Comfort",
    name: "Budget + Comfort",
    groupCost: 20000,
    description: "Volvo/train, shared cabs, homestay, better cafés."
  },
  {
    value: "Luxury",
    name: "Comfortable Explorer",
    groupCost: 40000,
    description: "Private cab, boutique hotel, premium food."
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    for (const pkg of packages) {
      await Package.findOneAndUpdate({ value: pkg.value }, pkg, { upsert: true });
    }

    console.log("Packages seeded successfully.");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err.message);
    process.exit(1);
  }
}

seed();
