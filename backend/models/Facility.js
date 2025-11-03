const mongoose = require('mongoose');
const FacilitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g. "clinic", "pharmacy"
  location: { type: String, required: true }
});
module.exports = mongoose.model('Facility', FacilitySchema);
