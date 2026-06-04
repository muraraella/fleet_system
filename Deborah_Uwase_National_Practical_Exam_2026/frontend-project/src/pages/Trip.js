import React, { useState, useEffect } from 'react';
import API from '../axios';

const Trip = () => {
  const [formData, setFormData] = useState({
    vehicleId: '', plateNumber: '', driverName: '', tripDate: '', destination: '', fuelConsumed: '', tripCost: '',
  });
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTrips();
    fetchVehicles();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await API.get('/trips');
      setTrips(res.data);
    } catch {
      console.error('Failed to fetch trips');
    }
  };

  const fetchVehicles = async () => {
    try {
      const res = await API.get('/vehicles');
      setVehicles(res.data);
    } catch {
      console.error('Failed to fetch vehicles');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'vehicleId') {
      const selected = vehicles.find((v) => v._id === value);
      setFormData({ ...formData, vehicleId: value, plateNumber: selected ? selected.plateNumber : '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      await API.post('/trips', formData);
      setMessage({ type: 'success', text: 'Trip recorded successfully!' });
      setFormData({
        vehicleId: '', plateNumber: '', driverName: '', tripDate: '', destination: '', fuelConsumed: '', tripCost: '',
      });
      fetchTrips();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to record trip' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Trip Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Record New Trip</h2>
          {message.text && (
            <div className={`px-4 py-3 rounded-lg mb-4 text-sm ${
              message.type === 'success'
                ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                : 'bg-red-500/10 border border-red-500/30 text-red-400'
            }`}>
              {message.text}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Select Vehicle</label>
              <select
                name="vehicleId" value={formData.vehicleId} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              >
                <option value="">-- Select Vehicle --</option>
                {vehicles.map((v) => (
                  <option key={v._id} value={v._id}>{v.vehicleName} - {v.plateNumber}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Plate Number</label>
              <input
                type="text" name="plateNumber" value={formData.plateNumber} readOnly
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-gray-400 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Driver Name</label>
              <input
                type="text" name="driverName" value={formData.driverName} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="Driver's full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Trip Date</label>
              <input
                type="date" name="tripDate" value={formData.tripDate} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Destination</label>
              <input
                type="text" name="destination" value={formData.destination} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="e.g. Kicukiro"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Fuel Consumed (L)</label>
                <input
                  type="number" name="fuelConsumed" value={formData.fuelConsumed} onChange={handleChange} required min="0" step="0.1"
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  placeholder="0.0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Trip Cost (RWF)</label>
                <input
                  type="number" name="tripCost" value={formData.tripCost} onChange={handleChange} required min="0"
                  className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  placeholder="0"
                />
              </div>
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-500 hover:to-accent-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-accent-600/30 disabled:opacity-50"
            >
              {loading ? 'Recording...' : 'Record Trip'}
            </button>
          </form>
        </div>

        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Trip History</h2>
          {trips.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No trips recorded yet.</p>
          ) : (
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-dark-600">
                    <th className="pb-3 text-gray-400 text-sm font-medium">Date</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Vehicle</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Driver</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Destination</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Fuel</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {trips.map((t) => (
                    <tr key={t._id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                      <td className="py-3 text-white text-sm">{new Date(t.tripDate).toLocaleDateString()}</td>
                      <td className="py-3 text-gray-300 text-sm">{t.vehicleId?.vehicleName || t.plateNumber}</td>
                      <td className="py-3 text-gray-300 text-sm">{t.driverName}</td>
                      <td className="py-3 text-gray-300 text-sm">{t.destination}</td>
                      <td className="py-3 text-gray-300 text-sm">{t.fuelConsumed}L</td>
                      <td className="py-3 text-gray-300 text-sm">{t.tripCost.toLocaleString()} RWF</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Trip;
