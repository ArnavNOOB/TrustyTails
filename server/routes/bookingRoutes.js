const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBookingRequests,
  updateBookingStatus
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.post('/', authorize('owner'), createBooking);
router.get('/my-bookings', getMyBookings);
router.get('/requests', authorize('caretaker'), getBookingRequests);
router.patch('/:id/status', updateBookingStatus);

module.exports = router;
