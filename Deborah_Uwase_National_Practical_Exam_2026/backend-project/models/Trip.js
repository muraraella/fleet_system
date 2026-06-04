const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  vehicleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicle',
    required: true,
  },
  plateNumber: {
    type: String,
    required: [true, 'Plate number is required'],
  },
  driverName: {
    type: String,
    required: [true, 'Driver name is required'],
    trim: true,
  },
  tripDate: {
    type: Date,
    required: [true, 'Trip date is required'],
  },
  destination: {
    type: String,
    required: [true, 'Destination is required'],
    trim: true,
  },
  fuelConsumed: {
    type: Number,
    required: [true, 'Fuel consumed is required'],
  },
  tripCost: {
    type: Number,
    required: [true, 'Trip cost is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Trip', tripSchema);
