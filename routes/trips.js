const express = require("express");
const router = express.Router();
const Trip = require("../models/Trip");

// POST /api/trips  -> create a new trip, returns its id
router.post("/", async (req, res) => {
  try {
    const { city, people, days, activity, package: pkg, groupCost, perPerson } = req.body;

    if (!city || !people || !days || !activity || !pkg || !groupCost || !perPerson) {
      return res.status(400).json({ error: "Missing required trip fields." });
    }

    const trip = await Trip.create({
      city,
      people: Number(people),
      days,
      activity,
      package: pkg,
      groupCost: Number(groupCost),
      perPerson: Number(perPerson)
    });

    res.status(201).json(trip);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save trip." });
  }
});

// GET /api/trips/:id -> fetch a saved trip by id
router.get("/:id", async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({ error: "Trip not found." });
    }
    res.json(trip);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid trip id." });
  }
});

module.exports = router;
