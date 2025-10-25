const Medicine = require('../models/Medicine');

// Add new medicine
exports.addMedicine = async (req, res) => {
  try {
    const { name, stock, expiryDate } = req.body;
    const medicine = new Medicine({ name, stock, expiryDate });
    await medicine.save();
    res.json({ msg: 'Medicine added successfully', medicine });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Get all medicines
exports.getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Update medicine by ID
exports.updateMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!medicine) return res.status(404).json({ msg: 'Medicine not found' });
    res.json({ msg: 'Medicine updated', medicine });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};

// Delete medicine by ID
exports.deleteMedicine = async (req, res) => {
  try {
    const medicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!medicine) return res.status(404).json({ msg: 'Medicine not found' });
    res.json({ msg: 'Medicine deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
};
