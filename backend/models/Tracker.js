const mongoose = require('mongoose');
const TrackerSchema = new mongoose.Schema({
  birthDate: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Tracker', TrackerSchema);
