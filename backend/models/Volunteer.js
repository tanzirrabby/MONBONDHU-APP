const mongoose = require('mongoose');
const VolunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  skills: { type: String, required: true },
  phone: { type: String }
});
module.exports = mongoose.model('Volunteer', VolunteerSchema);
