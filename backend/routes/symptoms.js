const express = require('express');
const router = express.Router();

const symptoms = [
  { name: "Diarrhea", sign: "3+ days, severe dehydration: see doctor." },
  { name: "Chest Pain", sign: "Urgent care, not to ignore." }
];

router.get('/', (req, res) => {
  res.json(symptoms);
});
module.exports = router;
