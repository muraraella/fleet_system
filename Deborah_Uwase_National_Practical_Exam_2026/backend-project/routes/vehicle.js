const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Vehicle = require('../models/Vehicle');

router.use(authMiddleware);

router.post('/', async (req, res) => {
  try {
    const { vehicleName, plateNumber, model, fuelType, capacity } = req.body;
    const existing = await Vehicle.findOne({ plateNumber });
    if (existing) {
      return res.status(400).json({ message: 'Vehicle with this plate number already exists' });
    }
    const vehicle = new Vehicle({
      userId: req.session.userId,
      vehicleName,
      plateNumber,
      model,
      fuelType,
      capacity,
    });
    await vehicle.save();
    res.status(201).json({ message: 'Vehicle added successfully', vehicle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ userId: req.session.userId }).sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({ _id: req.params.id, userId: req.session.userId });
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json(vehicle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
