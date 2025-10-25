const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  name: String,
  stock: Number,
  expiryDate: String
});

module.exports = mongoose.model('Medicine', MedicineSchema);
