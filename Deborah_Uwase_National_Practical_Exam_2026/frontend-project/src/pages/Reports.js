import React, { useState } from 'react';
import API from '../axios';

const Reports = () => {
  const [tripDate, setTripDate] = useState(new Date().toISOString().split('T')[0]);
  const [tripReport, setTripReport] = useState(null);
  const [fleetStatus, setFleetStatus] = useState(null);
  const [loading, setLoading] = useState({ trip: false, fleet: false });
  const [error, setError] = useState({ trip: '', fleet: '' });

  const fetchTripReport = async () => {
    setLoading({ ...loading, trip: true });
    setError({ ...error, trip: '' });
    try {
      const res = await API.get(`/reports/daily-trips?date=${tripDate}`);
      setTripReport(res.data);
    } catch (err) {
      setError({ ...error, trip: 'Failed to load trip report' });
    } finally {
      setLoading({ ...loading, trip: false });
    }
  };

  const fetchFleetStatus = async () => {
    setLoading({ ...loading, fleet: true });
    setError({ ...error, fleet: '' });
    try {
      const res = await API.get('/reports/fleet-status');
      setFleetStatus(res.data);
    } catch (err) {
      setError({ ...error, fleet: 'Failed to load fleet status' });
    } finally {
      setLoading({ ...loading, fleet: false });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Reports</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Daily Trip Report */}
        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Daily Trip Report</h2>
          <div className="flex items-center space-x-3 mb-6">
            <input
              type="date" value={tripDate} onChange={(e) => setTripDate(e.target.value)}
              className="flex-1 px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
            <button
              onClick={fetchTripReport} disabled={loading.trip}
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-primary-600/30 disabled:opacity-50"
            >
              {loading.trip ? 'Loading...' : 'Generate'}
            </button>
          </div>

          {error.trip && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
              {error.trip}
            </div>
          )}

          {tripReport && (
            <div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-dark-900/50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-primary-400">{tripReport.tripCount}</p>
                  <p className="text-gray-400 text-sm">Trips</p>
                </div>
                <div className="bg-dark-900/50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-accent-400">{tripReport.totalFuel.toFixed(1)}L</p>
                  <p className="text-gray-400 text-sm">Total Fuel</p>
                </div>
                <div className="bg-dark-900/50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold text-green-400">{tripReport.totalCost.toLocaleString()} RWF</p>
                  <p className="text-gray-400 text-sm">Total Cost</p>
                </div>
              </div>

              {tripReport.trips.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No trips on this date.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-dark-600">
                        <th className="pb-2 text-gray-400 text-xs font-medium">Vehicle</th>
                        <th className="pb-2 text-gray-400 text-xs font-medium">Driver</th>
                        <th className="pb-2 text-gray-400 text-xs font-medium">Destination</th>
                        <th className="pb-2 text-gray-400 text-xs font-medium">Fuel</th>
                        <th className="pb-2 text-gray-400 text-xs font-medium">Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tripReport.trips.map((t) => (
                        <tr key={t._id} className="border-b border-dark-700/50">
                          <td className="py-2 text-white text-sm">{t.vehicleId?.vehicleName || t.plateNumber}</td>
                          <td className="py-2 text-gray-300 text-sm">{t.driverName}</td>
                          <td className="py-2 text-gray-300 text-sm">{t.destination}</td>
                          <td className="py-2 text-gray-300 text-sm">{t.fuelConsumed}L</td>
                          <td className="py-2 text-gray-300 text-sm">{t.tripCost.toLocaleString()} RWF</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fleet Status Report */}
        <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700">
          <h2 className="text-xl font-semibold text-white mb-6">Daily Fleet Status</h2>
          <button
            onClick={fetchFleetStatus} disabled={loading.fleet}
            className="w-full mb-6 py-3 bg-gradient-to-r from-accent-600 to-accent-700 hover:from-accent-500 hover:to-accent-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-accent-600/30 disabled:opacity-50"
          >
            {loading.fleet ? 'Loading...' : 'Generate Fleet Status Report'}
          </button>

          {error.fleet && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
              {error.fleet}
            </div>
          )}

          {fleetStatus && (
            <div>
              {fleetStatus.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No vehicles registered yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-dark-600">
                        <th className="pb-3 text-gray-400 text-sm font-medium">Vehicle Name</th>
                        <th className="pb-3 text-gray-400 text-sm font-medium">Fuel Consumed</th>
                        <th className="pb-3 text-gray-400 text-sm font-medium">Maintenance</th>
                        <th className="pb-3 text-gray-400 text-sm font-medium">Availability</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fleetStatus.map((v, idx) => (
                        <tr key={idx} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                          <td className="py-3 text-white font-medium">{v.vehicleName}</td>
                          <td className="py-3 text-gray-300">{v.fuelConsumed.toFixed(1)}L</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              v.maintenanceStatus === 'Available' ? 'bg-green-500/20 text-green-400' :
                              v.maintenanceStatus === 'In Maintenance' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-red-500/20 text-red-400'
                            }`}>
                              {v.maintenanceStatus}
                            </span>
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              v.vehicleAvailability === 'Available' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                              {v.vehicleAvailability}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
