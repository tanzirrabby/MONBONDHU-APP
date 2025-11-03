const mongoose = require('mongoose');
const SymptomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sign: { type: String, required: true }
});
module.exports = mongoose.model('Symptom', SymptomSchema);
