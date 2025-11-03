const express = require('express');
const router = express.Router();

// Demo placeholder endpoint
router.get('/', (req, res) => {
  res.json({ msg: "Voice API ready" });
});
module.exports = router;
