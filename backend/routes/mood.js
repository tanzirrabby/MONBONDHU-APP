const express = require('express');
const router = express.Router();
const Mood = require('../models/Mood');

router.post('/', async (req, res) => {
  try {
    const saved = await Mood.create({ mood: req.body.mood, date: new Date() });
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Unable to save mood' });
  }
});

router.get('/', async (req, res) => {
  try {
    const moods = await Mood.find();
    res.json(moods);
  } catch (err) {
    res.status(500).json({ error: 'Fetch error' });
  }
});
module.exports = router;
