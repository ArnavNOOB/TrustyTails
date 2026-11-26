const User = require('../models/User');
const Service = require('../models/Service');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      role,
      city,
      location,
      experience,
      introduction,
      servicesOffered,
      acceptedPetTypes,
      hourlyRate,
      dailyRate
    } = req.body;

    // Check user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    const userData = {
      name,
      email,
      password,
      phone: phone || '',
      role: role || 'owner',
      city: city || location || '',
      location: location || city || '',
      introduction: introduction || '',
      experience: experience || '',
      acceptedPetTypes: acceptedPetTypes || ['Dog', 'Cat'],
      hourlyRate: hourlyRate || 25,
      dailyRate: dailyRate || 65
    };

    const user = await User.create(userData);

    // If caretaker registered with services, create services
    if (user.role === 'caretaker') {
      if (Array.isArray(servicesOffered) && servicesOffered.length > 0) {
        for (const s of servicesOffered) {
          await Service.create({
            caretakerId: user._id,
            title: typeof s === 'string' ? s : s.title,
            description: s.description || `Professional ${typeof s === 'string' ? s : s.title} service for your pets`,
            price: s.price || (s.pricingUnit === 'per hour' ? user.hourlyRate : user.dailyRate),
            pricingUnit: s.pricingUnit || 'per day',
            supportedPetTypes: s.supportedPetTypes || user.acceptedPetTypes
          });
        }
      } else {
        // Default initial services for caretaker
        await Service.create([
          {
            caretakerId: user._id,
            title: 'Pet Sitting',
            description: 'In-home continuous pet sitting, attention, companionship, and affection.',
            price: user.dailyRate || 65,
            pricingUnit: 'per day',
            supportedPetTypes: user.acceptedPetTypes
          },
          {
            caretakerId: user._id,
            title: 'Dog Walking',
            description: 'Energetic outdoor walk, hydration, and exercise for 45-60 minutes.',
            price: user.hourlyRate || 25,
            pricingUnit: 'per hour',
            supportedPetTypes: ['Dog']
          }
        ]);
      }
    }

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        location: user.location,
        city: user.city,
        introduction: user.introduction,
        experience: user.experience,
        profileImage: user.profileImage,
        averageRating: user.averageRating,
        token: generateToken(user._id)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        location: user.location,
        city: user.city,
        introduction: user.introduction,
        experience: user.experience,
        profileImage: user.profileImage,
        averageRating: user.averageRating,
        availabilityStatus: user.availabilityStatus,
        token: generateToken(user._id)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe
};
