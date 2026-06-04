const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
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
  serviceType: {
    type: String,
    required: [true, 'Service type is required'],
    trim: true,
  },
  maintenanceCost: {
    type: Number,
    required: [true, 'Maintenance cost is required'],
  },
  maintenanceDate: {
    type: Date,
    required: [true, 'Maintenance date is required'],
  },
  vehicleStatus: {
    type: String,
    required: [true, 'Vehicle status is required'],
    enum: ['Available', 'In Maintenance', 'Out of Service'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Maintenance', maintenanceSchema);
