const Booking = require('../models/Booking');
const Pet = require('../models/Pet');
const Service = require('../models/Service');
const User = require('../models/User');
const Notification = require('../models/Notification');

// Helper to check for booking conflict
const checkBookingConflict = async (caretakerId, startDate, endDate, excludeBookingId = null) => {
  const query = {
    caretakerId,
    status: { $in: ['Accepted', 'Confirmed', 'In Progress'] },
    // Dates overlap if: newStart <= existingEnd AND newEnd >= existingStart
    $and: [
      { startDate: { $lte: new Date(endDate) } },
      { endDate: { $gte: new Date(startDate) } }
    ]
  };

  if (excludeBookingId) {
    query._id = { $ne: excludeBookingId };
  }

  const conflictingBooking = await Booking.findOne(query);
  return conflictingBooking;
};

// @desc    Create new booking request
// @route   POST /api/bookings
// @access  Private (Owner)
const createBooking = async (req, res, next) => {
  try {
    const {
      caretakerId,
      petId,
      serviceId,
      startDate,
      endDate,
      startTime,
      endTime,
      instructions,
      specialCareRequirements
    } = req.body;

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({ success: false, message: 'Invalid start or end date' });
    }
    if (end < start) {
      return res.status(400).json({ success: false, message: 'End date cannot be earlier than start date' });
    }

    // Validate pet belongs to owner
    const pet = await Pet.findById(petId);
    if (!pet || pet.ownerId.toString() !== req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Selected pet is invalid or does not belong to you' });
    }

    // Validate caretaker
    const caretaker = await User.findOne({ _id: caretakerId, role: 'caretaker' });
    if (!caretaker) {
      return res.status(404).json({ success: false, message: 'Caretaker not found' });
    }

    // Validate service
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // Check conflict with already confirmed or accepted bookings
    const conflict = await checkBookingConflict(caretakerId, start, end);
    if (conflict) {
      return res.status(400).json({
        success: false,
        message: 'This caretaker already has a confirmed booking for the selected dates. Please choose different dates.'
      });
    }

    // Calculate total amount
    let totalAmount = 0;
    const diffTime = Math.abs(end - start);
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    if (service.pricingUnit === 'per hour') {
      // Estimate 4 hours default if single day, or use service price
      totalAmount = service.price * 2 * diffDays;
    } else {
      totalAmount = service.price * diffDays;
    }

    const booking = await Booking.create({
      ownerId: req.user._id,
      caretakerId,
      petId,
      serviceId,
      startDate: start,
      endDate: end,
      startTime: startTime || '09:00 AM',
      endTime: endTime || '06:00 PM',
      totalAmount,
      instructions: instructions || '',
      specialCareRequirements: specialCareRequirements || '',
      status: 'Pending'
    });

    // Create notification for caretaker
    await Notification.create({
      userId: caretakerId,
      title: 'New Booking Request',
      message: `${req.user.name} has requested ${service.title} for ${pet.name} from ${start.toLocaleDateString()} to ${end.toLocaleDateString()}.`,
      type: 'booking_request',
      relatedId: booking._id
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('ownerId', 'name email phone profileImage')
      .populate('caretakerId', 'name email phone location profileImage')
      .populate('petId', 'name type breed image')
      .populate('serviceId', 'title price pricingUnit');

    res.status(201).json({
      success: true,
      data: populatedBooking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's bookings (Owner or Caretaker)
// @route   GET /api/bookings/my-bookings
// @access  Private
const getMyBookings = async (req, res, next) => {
  try {
    let query = {};
    if (req.user.role === 'owner') {
      query.ownerId = req.user._id;
    } else {
      query.caretakerId = req.user._id;
    }

    const bookings = await Booking.find(query)
      .populate('ownerId', 'name email phone profileImage')
      .populate('caretakerId', 'name email phone location city profileImage averageRating')
      .populate('petId', 'name type breed age gender image specialRequirements')
      .populate('serviceId', 'title price pricingUnit')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get caretaker booking requests
// @route   GET /api/bookings/requests
// @access  Private (Caretaker)
const getBookingRequests = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ caretakerId: req.user._id })
      .populate('ownerId', 'name email phone profileImage')
      .populate('petId', 'name type breed age gender image specialRequirements medicalInformation')
      .populate('serviceId', 'title price pricingUnit')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status (Accept, Reject, In Progress, Completed, Cancel)
// @route   PATCH /api/bookings/:id/status
// @access  Private
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id)
      .populate('ownerId', 'name email')
      .populate('caretakerId', 'name email');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const isOwner = booking.ownerId._id.toString() === req.user._id.toString();
    const isCaretaker = booking.caretakerId._id.toString() === req.user._id.toString();

    if (!isOwner && !isCaretaker) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this booking' });
    }

    // Owner can only cancel pending or accepted bookings
    if (isOwner) {
      if (status !== 'Cancelled') {
        return res.status(400).json({ success: false, message: 'Owners can only cancel bookings' });
      }
      if (['Completed', 'Cancelled'].includes(booking.status)) {
        return res.status(400).json({ success: false, message: `Cannot cancel a booking that is ${booking.status}` });
      }
    }

    // Caretaker actions
    if (isCaretaker) {
      const validCaretakerStatuses = ['Accepted', 'Rejected', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
      if (!validCaretakerStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status for caretaker' });
      }

      // Check conflict if accepting or confirming
      if (['Accepted', 'Confirmed'].includes(status)) {
        const conflict = await checkBookingConflict(booking.caretakerId._id, booking.startDate, booking.endDate, booking._id);
        if (conflict) {
          return res.status(400).json({
            success: false,
            message: 'You already have another confirmed booking during this period. Please reject or resolve conflicts first.'
          });
        }
      }
    }

    booking.status = status;
    await booking.save();

    // Notify counterpart
    const recipientId = isOwner ? booking.caretakerId._id : booking.ownerId._id;
    const actorName = req.user.name;

    await Notification.create({
      userId: recipientId,
      title: `Booking ${status}`,
      message: `${actorName} updated booking status to '${status}'.`,
      type: 'booking_status',
      relatedId: booking._id
    });

    const updatedBooking = await Booking.findById(booking._id)
      .populate('ownerId', 'name email phone profileImage')
      .populate('caretakerId', 'name email phone location city profileImage averageRating')
      .populate('petId', 'name type breed age gender image specialRequirements')
      .populate('serviceId', 'title price pricingUnit');

    res.json({
      success: true,
      data: updatedBooking
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingRequests,
  updateBookingStatus
};
