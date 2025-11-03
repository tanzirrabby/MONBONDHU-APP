const express = require('express');
const router = express.Router();
const Help = require('../models/Help');

router.post('/', async (req, res) => {
  try {
    const saved = await Help.create({ message: req.body.message, date: new Date() });
    res.status(201).json({ msg: 'Received', saved });
  } catch (err) {
    res.status(500).json({ error: 'Unable to save' });
  }
});

router.get('/', async (req, res) => {
  try {
    const helps = await Help.find();
    res.json(helps);
  } catch (err) {
    res.status(500).json({ error: 'Fetch error' });
  }
});
module.exports = router;
