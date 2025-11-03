const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');

router.post('/', async (req, res) => {
  try {
    const saved = await Volunteer.create({ name: req.body.name, skills: req.body.skills, phone: req.body.phone });
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Unable to save volunteer' });
  }
});

router.get('/', async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (err) {
    res.status(500).json({ error: 'Fetch error' });
  }
});
module.exports = router;
