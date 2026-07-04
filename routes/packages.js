const express = require("express");
const router = express.Router();
const Package = require("../models/Package");

// GET /api/packages -> list all packages with current pricing
router.get("/", async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch packages." });
  }
});

module.exports = router;
