const Review = require('../models/Review');
const Booking = require('../models/Booking');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Create a review for a completed booking
// @route   POST /api/reviews
// @access  Private (Owner)
const createReview = async (req, res, next) => {
  try {
    const { bookingId, rating, comment } = req.body;

    if (!bookingId || !rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please provide bookingId, rating (1-5), and feedback comment' });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Must be the owner of the booking
    if (booking.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'You can only review bookings made by yourself' });
    }

    // Must be completed
    if (booking.status !== 'Completed') {
      return res.status(400).json({ success: false, message: 'You can only leave a review after the service is marked Completed' });
    }

    // Prevent duplicate reviews
    const existingReview = await Review.findOne({ bookingId });
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this booking' });
    }

    const review = await Review.create({
      bookingId,
      ownerId: req.user._id,
      caretakerId: booking.caretakerId,
      rating: Number(rating),
      comment
    });

    // Recalculate caretaker average rating
    const allReviews = await Review.find({ caretakerId: booking.caretakerId });
    const totalRating = allReviews.reduce((acc, curr) => acc + curr.rating, 0);
    const averageRating = Number((totalRating / allReviews.length).toFixed(1));

    await User.findByIdAndUpdate(booking.caretakerId, {
      averageRating,
      reviewCount: allReviews.length
    });

    // Notify caretaker
    await Notification.create({
      userId: booking.caretakerId,
      title: 'New Review Received!',
      message: `${req.user.name} rated your service ${rating} stars: "${comment.substring(0, 50)}..."`,
      type: 'review',
      relatedId: review._id
    });

    const populatedReview = await Review.findById(review._id).populate('ownerId', 'name profileImage');

    res.status(201).json({
      success: true,
      data: populatedReview
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a caretaker
// @route   GET /api/reviews/:caretakerId
// @access  Public
const getCaretakerReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ caretakerId: req.params.caretakerId })
      .populate('ownerId', 'name profileImage')
      .populate('bookingId', 'serviceId startDate endDate')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getCaretakerReviews
};
