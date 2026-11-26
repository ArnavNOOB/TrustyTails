const express = require('express');
const router = express.Router();
const { createReview, getCaretakerReviews } = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('owner'), createReview);
router.get('/:caretakerId', getCaretakerReviews);

module.exports = router;
