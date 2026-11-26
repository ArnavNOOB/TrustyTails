const User = require('../models/User');
const Service = require('../models/Service');
const Review = require('../models/Review');

// @desc    Get all caretakers with filters & search
// @route   GET /api/caretakers
// @access  Public
const getCaretakers = async (req, res, next) => {
  try {
    const {
      location,
      serviceType,
      petType,
      minPrice,
      maxPrice,
      availability,
      minRating,
      sort
    } = req.query;

    const query = { role: 'caretaker' };

    // Location search
    if (location && location.trim() !== '') {
      const locRegex = new RegExp(location.trim(), 'i');
      query.$or = [
        { location: locRegex },
        { city: locRegex },
        { name: locRegex }
      ];
    }

    // Availability filter
    if (availability && availability !== 'all') {
      query.availabilityStatus = availability;
    }

    // Min rating filter
    if (minRating) {
      query.averageRating = { $gte: parseFloat(minRating) };
    }

    // Pet type filter
    if (petType && petType !== 'all') {
      query.acceptedPetTypes = petType;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.dailyRate = {};
      if (minPrice) query.dailyRate.$gte = Number(minPrice);
      if (maxPrice) query.dailyRate.$lte = Number(maxPrice);
    }

    // Sorting
    let sortOption = { averageRating: -1, reviewCount: -1 };
    if (sort === 'lowest_price') {
      sortOption = { dailyRate: 1 };
    } else if (sort === 'highest_price') {
      sortOption = { dailyRate: -1 };
    } else if (sort === 'most_experienced') {
      sortOption = { experience: -1 };
    } else if (sort === 'highest_rated') {
      sortOption = { averageRating: -1, reviewCount: -1 };
    }

    let caretakers = await User.find(query).select('-password').sort(sortOption);

    // If serviceType filter is specified, filter caretakers who offer that service
    if (serviceType && serviceType !== 'all') {
      const matchingServices = await Service.find({
        title: new RegExp(serviceType, 'i')
      }).distinct('caretakerId');

      caretakers = caretakers.filter(c => matchingServices.some(id => id.toString() === c._id.toString()));
    }

    // Attach services to each caretaker
    const caretakerIds = caretakers.map(c => c._id);
    const services = await Service.find({ caretakerId: { $in: caretakerIds } });

    const caretakersWithServices = caretakers.map(caretaker => {
      const caretakerServices = services.filter(s => s.caretakerId.toString() === caretaker._id.toString());
      return {
        ...caretaker.toObject(),
        services: caretakerServices
      };
    });

    res.json({
      success: true,
      count: caretakersWithServices.length,
      data: caretakersWithServices
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single caretaker profile by ID
// @route   GET /api/caretakers/:id
// @access  Public
const getCaretakerById = async (req, res, next) => {
  try {
    const caretaker = await User.findOne({ _id: req.params.id, role: 'caretaker' }).select('-password');
    if (!caretaker) {
      return res.status(404).json({ success: false, message: 'Caretaker not found' });
    }

    const services = await Service.find({ caretakerId: caretaker._id });
    const reviews = await Review.find({ caretakerId: caretaker._id })
      .populate('ownerId', 'name profileImage')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        ...caretaker.toObject(),
        services,
        reviews
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update caretaker profile
// @route   PUT /api/caretakers/profile
// @access  Private (Caretaker)
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      'name',
      'phone',
      'location',
      'city',
      'introduction',
      'experience',
      'acceptedPetTypes',
      'availabilityStatus',
      'hourlyRate',
      'dailyRate',
      'profileImage'
    ];

    const updates = {};
    Object.keys(req.body).forEach(field => {
      if (allowedFields.includes(field)) {
        updates[field] = req.body[field];
      }
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    }).select('-password');

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCaretakers,
  getCaretakerById,
  updateProfile
};
