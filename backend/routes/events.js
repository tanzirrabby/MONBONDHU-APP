const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

router.post('/', async (req, res) => {
  try {
    const saved = await Event.create({ name: req.body.name, date: req.body.date, location: req.body.location });
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Unable to save event' });
  }
});

router.get('/', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Fetch error' });
  }
});
module.exports = router;
