const Service = require('../models/Service');

// @desc    Get services
// @route   GET /api/services
// @access  Public
const getServices = async (req, res, next) => {
  try {
    const { caretakerId } = req.query;
    const filter = caretakerId ? { caretakerId } : {};
    const services = await Service.find(filter).populate('caretakerId', 'name profileImage location averageRating');
    res.json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add new service
// @route   POST /api/services
// @access  Private (Caretaker)
const addService = async (req, res, next) => {
  try {
    const { title, description, price, pricingUnit, supportedPetTypes } = req.body;

    const service = await Service.create({
      caretakerId: req.user._id,
      title,
      description,
      price,
      pricingUnit: pricingUnit || 'per day',
      supportedPetTypes: supportedPetTypes || ['Dog', 'Cat']
    });

    res.status(201).json({
      success: true,
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update service
// @route   PUT /api/services/:id
// @access  Private (Caretaker)
const updateService = async (req, res, next) => {
  try {
    let service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    if (service.caretakerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this service' });
    }

    service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete service
// @route   DELETE /api/services/:id
// @access  Private (Caretaker)
const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    if (service.caretakerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this service' });
    }

    await service.deleteOne();

    res.json({
      success: true,
      message: 'Service removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServices,
  addService,
  updateService,
  deleteService
};
