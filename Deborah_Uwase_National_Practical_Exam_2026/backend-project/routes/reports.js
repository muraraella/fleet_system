const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Trip = require('../models/Trip');
const Maintenance = require('../models/Maintenance');
const Vehicle = require('../models/Vehicle');

router.use(authMiddleware);

router.get('/daily-trips', async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date || new Date().toISOString().split('T')[0];

    const startOfDay = new Date(queryDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(queryDate);
    endOfDay.setHours(23, 59, 59, 999);

    const trips = await Trip.find({
      userId: req.session.userId,
      tripDate: { $gte: startOfDay, $lte: endOfDay },
    })
      .populate('vehicleId', 'vehicleName plateNumber')
      .sort({ tripDate: -1 });

    const totalFuel = trips.reduce((sum, t) => sum + t.fuelConsumed, 0);
    const totalCost = trips.reduce((sum, t) => sum + t.tripCost, 0);

    res.json({ date: queryDate, trips, totalFuel, totalCost, tripCount: trips.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/fleet-status', async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ userId: req.session.userId });

    const statusReport = await Promise.all(
      vehicles.map(async (vehicle) => {
        const trips = await Trip.find({ vehicleId: vehicle._id, userId: req.session.userId });
        const totalFuel = trips.reduce((sum, t) => sum + t.fuelConsumed, 0);

        const latestMaintenance = await Maintenance.findOne({
          vehicleId: vehicle._id,
          userId: req.session.userId,
        }).sort({ maintenanceDate: -1 });

        const maintenanceStatus = latestMaintenance ? latestMaintenance.vehicleStatus : 'Available';

        const inMaintenance = maintenanceStatus === 'In Maintenance' || maintenanceStatus === 'Out of Service';
        const vehicleAvailability = inMaintenance ? 'Unavailable' : 'Available';

        return {
          vehicleName: vehicle.vehicleName,
          plateNumber: vehicle.plateNumber,
          fuelConsumed: totalFuel,
          maintenanceStatus,
          vehicleAvailability,
        };
      })
    );

    res.json(statusReport);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
