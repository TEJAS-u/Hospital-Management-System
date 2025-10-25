const express = require('express');
const router = express.Router();
const {
  addMedicine,
  getMedicines,
  updateMedicine,
  deleteMedicine
} = require('../controllers/medicineController');

// CRUD routes for medicines
router.post('/add', addMedicine);           // Add medicine
router.get('/all', getMedicines);          // Get all medicines
router.put('/update/:id', updateMedicine); // Update medicine
router.delete('/delete/:id', deleteMedicine); // Delete medicine

module.exports = router;
