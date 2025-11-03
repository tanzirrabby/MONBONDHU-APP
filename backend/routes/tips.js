const express = require('express');
const router = express.Router();

const tips = [
  { season: "Monsoon", tip: "Prevent dengue by clearing water." },
  { season: "Summer", tip: "ORS for diarrhea." }
];

router.get('/', (req, res) => {
  res.json(tips);
});
module.exports = router;
