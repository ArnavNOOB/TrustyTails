const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please provide the pet name'],
    trim: true
  },
  type: {
    type: String,
    enum: ['Dog', 'Cat', 'Other'],
    required: [true, 'Please select animal type']
  },
  breed: {
    type: String,
    default: ''
  },
  age: {
    type: Number,
    required: [true, 'Please provide age in years']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Unknown'],
    default: 'Male'
  },
  weight: {
    type: String,
    default: ''
  },
  specialRequirements: {
    type: String,
    default: ''
  },
  medicalInformation: {
    type: String,
    default: ''
  },
  vaccinationDetails: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Pet', petSchema);
