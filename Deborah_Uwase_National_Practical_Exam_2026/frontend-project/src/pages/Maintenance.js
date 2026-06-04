import React, { useState, useEffect } from 'react';
import API from '../axios';

const Maintenance = () => {
  const [formData, setFormData] = useState({
    vehicleId: '', plateNumber: '', serviceType: '', maintenanceCost: '', maintenanceDate: '', vehicleStatus: 'Available',
  });
  const [records, setRecords] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const statusOptions = ['Available', 'In Maintenance', 'Out of Service'];
  const serviceOptions = ['Oil Change', 'Tire Replacement', 'Brake Service', 'Engine Repair', 'General Checkup', 'AC Service', 'Battery Replacement', 'Other'];

  useEffect(() => {
    fetchRecords();
    fetchVehicles();
  }, []);

  const fetchRecords = async () => {
    try {
      const res = await API.get('/maintenance');
      setRecords(res.data);
    } catch {
      console.error('Failed to fetch maintenance records');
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

  const resetForm = () => {
    setFormData({
      vehicleId: '', plateNumber: '', serviceType: '', maintenanceCost: '', maintenanceDate: '', vehicleStatus: 'Available',
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setLoading(true);
    try {
      if (editingId) {
        await API.put(`/maintenance/${editingId}`, formData);
        setMessage({ type: 'success', text: 'Maintenance record updated successfully!' });
      } else {
        await API.post('/maintenance', formData);
        setMessage({ type: 'success', text: 'Maintenance record added successfully!' });
      }
      resetForm();
      fetchRecords();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Operation failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record) => {
    setFormData({
      vehicleId: record.vehicleId?._id || '',
      plateNumber: record.plateNumber,
      serviceType: record.serviceType,
      maintenanceCost: record.maintenanceCost,
      maintenanceDate: record.maintenanceDate.split('T')[0],
      vehicleStatus: record.vehicleStatus,
    });
    setEditingId(record._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this maintenance record?')) return;
    try {
      await API.delete(`/maintenance/${id}`);
      setMessage({ type: 'success', text: 'Maintenance record deleted successfully!' });
      fetchRecords();
      if (editingId === id) resetForm();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete record' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Maintenance Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">
            {editingId ? 'Edit Maintenance Record' : 'Add New Maintenance Record'}
          </h2>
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
              <input type="text" name="plateNumber" value={formData.plateNumber} readOnly
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-gray-400 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Service Type</label>
              <select name="serviceType" value={formData.serviceType} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                <option value="">-- Select Service --</option>
                {serviceOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Maintenance Cost (RWF)</label>
              <input type="number" name="maintenanceCost" value={formData.maintenanceCost} onChange={handleChange} required min="0"
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Maintenance Date</label>
              <input type="date" name="maintenanceDate" value={formData.maintenanceDate} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Vehicle Status</label>
              <select name="vehicleStatus" value={formData.vehicleStatus} onChange={handleChange} required
                className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                {statusOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="flex space-x-3">
              <button type="submit" disabled={loading}
                className="flex-1 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary-600/30 disabled:opacity-50">
                {loading ? 'Saving...' : editingId ? 'Update Record' : 'Add Record'}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm}
                  className="px-6 py-3 bg-dark-700 hover:bg-dark-600 text-gray-300 font-semibold rounded-lg transition-all duration-200">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Maintenance Records</h2>
          {records.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No maintenance records yet.</p>
          ) : (
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-dark-600">
                    <th className="pb-3 text-gray-400 text-sm font-medium">Date</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Vehicle</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Service</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Cost</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Status</th>
                    <th className="pb-3 text-gray-400 text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r) => (
                    <tr key={r._id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                      <td className="py-3 text-white text-sm">{new Date(r.maintenanceDate).toLocaleDateString()}</td>
                      <td className="py-3 text-gray-300 text-sm">{r.vehicleId?.vehicleName || r.plateNumber}</td>
                      <td className="py-3 text-gray-300 text-sm">{r.serviceType}</td>
                      <td className="py-3 text-gray-300 text-sm">{r.maintenanceCost.toLocaleString()} RWF</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          r.vehicleStatus === 'Available' ? 'bg-green-500/20 text-green-400' :
                          r.vehicleStatus === 'In Maintenance' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {r.vehicleStatus}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex space-x-2">
                          <button onClick={() => handleEdit(r)}
                            className="px-3 py-1 bg-primary-600/20 hover:bg-primary-600/40 text-primary-300 rounded-lg text-xs font-medium transition-colors">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(r._id)}
                            className="px-3 py-1 bg-red-600/20 hover:bg-red-600/40 text-red-300 rounded-lg text-xs font-medium transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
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

export default Maintenance;
