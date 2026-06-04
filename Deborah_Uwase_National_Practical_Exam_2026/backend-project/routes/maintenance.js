const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Maintenance = require('../models/Maintenance');
const Vehicle = require('../models/Vehicle');

router.use(authMiddleware);

router.post('/', async (req, res) => {
  try {
    const { vehicleId, plateNumber, serviceType, maintenanceCost, maintenanceDate, vehicleStatus } = req.body;

    const vehicle = await Vehicle.findOne({ _id: vehicleId, userId: req.session.userId });
    if (!vehicle) {
      return res.status(400).json({ message: 'Vehicle not found' });
    }

    const maintenance = new Maintenance({
      userId: req.session.userId,
      vehicleId,
      plateNumber,
      serviceType,
      maintenanceCost,
      maintenanceDate,
      vehicleStatus,
    });
    await maintenance.save();
    res.status(201).json({ message: 'Maintenance record added successfully', maintenance });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const records = await Maintenance.find({ userId: req.session.userId })
      .populate('vehicleId', 'vehicleName plateNumber')
      .sort({ maintenanceDate: -1 });
    res.json(records);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { serviceType, maintenanceCost, maintenanceDate, vehicleStatus } = req.body;
    const record = await Maintenance.findOneAndUpdate(
      { _id: req.params.id, userId: req.session.userId },
      { serviceType, maintenanceCost, maintenanceDate, vehicleStatus },
      { new: true, runValidators: true }
    );
    if (!record) {
      return res.status(404).json({ message: 'Maintenance record not found' });
    }
    res.json({ message: 'Maintenance record updated successfully', record });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const record = await Maintenance.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId,
    });
    if (!record) {
      return res.status(404).json({ message: 'Maintenance record not found' });
    }
    res.json({ message: 'Maintenance record deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
