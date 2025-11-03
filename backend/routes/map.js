const express = require('express');
const router = express.Router();

// For demo, use a local array
const facilities = [
  { name: "Clinic A", location: "Village X", type: "clinic" },
  { name: "Pharmacy B", location: "Village Y", type: "pharmacy" }
];

router.get('/', (req, res) => {
  res.json(facilities);
});

module.exports = router;
