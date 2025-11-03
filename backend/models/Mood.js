const mongoose = require('mongoose');
const MoodSchema = new mongoose.Schema({
  mood: String,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Mood', MoodSchema);
