import React, { useState, useEffect } from 'react';
import API from '../axios';

const Vehicle = () => {
  const [formData, setFormData] = useState({
    vehicleName: '', plateNumber: '', model: '', fuelType: 'Petrol', capacity: '',
  });
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await API.get('/vehicles');
      setVehicles(res.data);
    } catch {
      console.error('Failed to fetch vehicles');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      await API.post('/vehicles', formData);
      setMessage({ type: 'success', text: 'Vehicle added successfully!' });
      setFormData({ vehicleName: '', plateNumber: '', model: '', fuelType: 'Petrol', capacity: '' });
      fetchVehicles();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to add vehicle' });
    } finally {
      setLoading(false);
    }
  };

  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Vehicle Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Add New Vehicle</h2>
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
              <label className="block text-sm font-medium text-gray-300 mb-1">Vehicle Name</label>
              <input
                type="text" name="vehicleName" value={formData.vehicleName} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="e.g. Toyota Hiace"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Plate Number</label>
              <input
                type="text" name="plateNumber" value={formData.plateNumber} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="e.g. RAB 123 A"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Model</label>
              <input
                type="text" name="model" value={formData.model} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="e.g. 2023 Hiace"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Fuel Type</label>
              <select
                name="fuelType" value={formData.fuelType} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              >
                {fuelTypes.map((ft) => (
                  <option key={ft} value={ft}>{ft}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Capacity (passengers/kg)</label>
              <input
                type="number" name="capacity" value={formData.capacity} onChange={handleChange} required min="1"
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="e.g. 15"
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary-600/30 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Vehicle'}
            </button>
          </form>
        </div>

        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Registered Vehicles</h2>
          {vehicles.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No vehicles registered yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-dark-600">
                    <th className="pb-3 text-gray-400 text-sm font-medium">Name</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Plate</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Model</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Fuel</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Capacity</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((v) => (
                    <tr key={v._id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                      <td className="py-3 text-white">{v.vehicleName}</td>
                      <td className="py-3 text-gray-300">{v.plateNumber}</td>
                      <td className="py-3 text-gray-300">{v.model}</td>
                      <td className="py-3">
                        <span className="px-2 py-1 bg-dark-700 rounded text-xs text-gray-300">{v.fuelType}</span>
                      </td>
                      <td className="py-3 text-gray-300">{v.capacity}</td>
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

export default Vehicle;
