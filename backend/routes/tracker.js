const express = require('express');
const router = express.Router();
const Tracker = require('../models/Tracker');

router.post('/', async (req, res) => {
  try {
    const saved = await Tracker.create({ birthDate: req.body.birthDate });
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Unable to save tracker' });
  }
});

router.get('/', async (req, res) => {
  try {
    const trackers = await Tracker.find();
    res.json(trackers);
  } catch (err) {
    res.status(500).json({ error: 'Fetch error' });
  }
});
module.exports = router;
