const express = require('express');
const router = express.Router();
// In real app, aggregate stats from each model
router.get('/', async (req, res) => {
  // Demo - static stats
  const stats = {
    weeklyCheckIns: 122,
    helpRequestsByUpazila: { Comilla: 9, Feni: 7 },
    topTopics: ["Mental Health", "Child Vaccine"]
  };
  res.json(stats);
});

module.exports = router;
