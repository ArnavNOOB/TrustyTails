const express = require('express');
const router = express.Router();
const {
  getCaretakers,
  getCaretakerById,
  updateProfile
} = require('../controllers/caretakerController');
const { protect } = require('../middleware/auth');

router.get('/', getCaretakers);
router.put('/profile', protect, updateProfile);
router.get('/:id', getCaretakerById);

module.exports = router;
