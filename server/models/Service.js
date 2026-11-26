const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  caretakerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Please provide service title'],
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: [true, 'Please provide price']
  },
  pricingUnit: {
    type: String,
    enum: ['per hour', 'per day'],
    default: 'per day'
  },
  supportedPetTypes: {
    type: [String],
    default: ['Dog', 'Cat']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Service', serviceSchema);
