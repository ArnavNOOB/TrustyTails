const Pet = require('../models/Pet');

// @desc    Get all pets belonging to logged in owner
// @route   GET /api/pets/my-pets
// @access  Private (Owner)
const getMyPets = async (req, res, next) => {
  try {
    const pets = await Pet.find({ ownerId: req.user._id }).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: pets.length,
      data: pets
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single pet by ID
// @route   GET /api/pets/:id
// @access  Private
const getPetById = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ success: false, message: 'Pet not found' });
    }
    res.json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add new pet
// @route   POST /api/pets
// @access  Private (Owner)
const addPet = async (req, res, next) => {
  try {
    const {
      name,
      type,
      breed,
      age,
      gender,
      weight,
      specialRequirements,
      medicalInformation,
      vaccinationDetails,
      image
    } = req.body;

    const pet = await Pet.create({
      ownerId: req.user._id,
      name,
      type,
      breed,
      age,
      gender,
      weight,
      specialRequirements,
      medicalInformation,
      vaccinationDetails,
      image
    });

    res.status(201).json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update pet
// @route   PUT /api/pets/:id
// @access  Private (Owner)
const updatePet = async (req, res, next) => {
  try {
    let pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ success: false, message: 'Pet not found' });
    }

    // Verify ownership
    if (pet.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this pet' });
    }

    pet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete pet
// @route   DELETE /api/pets/:id
// @access  Private (Owner)
const deletePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ success: false, message: 'Pet not found' });
    }

    // Verify ownership
    if (pet.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this pet' });
    }

    await pet.deleteOne();

    res.json({
      success: true,
      message: 'Pet removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMyPets,
  getPetById,
  addPet,
  updatePet,
  deletePet
};
