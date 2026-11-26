const express = require('express');
const router = express.Router();
const {
  getServices,
  addService,
  updateService,
  deleteService
} = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getServices);
router.post('/', protect, authorize('caretaker'), addService);
router.route('/:id')
  .put(protect, authorize('caretaker'), updateService)
  .delete(protect, authorize('caretaker'), deleteService);

module.exports = router;
