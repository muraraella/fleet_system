const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Trip = require('../models/Trip');
const Vehicle = require('../models/Vehicle');

router.use(authMiddleware);

router.post('/', async (req, res) => {
  try {
    const { vehicleId, plateNumber, driverName, tripDate, destination, fuelConsumed, tripCost } = req.body;

    const vehicle = await Vehicle.findOne({ _id: vehicleId, userId: req.session.userId });
    if (!vehicle) {
      return res.status(400).json({ message: 'Vehicle not found' });
    }

    const trip = new Trip({
      userId: req.session.userId,
      vehicleId,
      plateNumber,
      driverName,
      tripDate,
      destination,
      fuelConsumed,
      tripCost,
    });
    await trip.save();
    res.status(201).json({ message: 'Trip recorded successfully', trip });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.session.userId })
      .populate('vehicleId', 'vehicleName plateNumber')
      .sort({ tripDate: -1 });
    res.json(trips);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
