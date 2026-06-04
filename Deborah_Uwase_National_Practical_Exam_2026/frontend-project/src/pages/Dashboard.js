import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../axios';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({ vehicles: 0, trips: 0, maintenance: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [vRes, tRes, mRes] = await Promise.all([
          API.get('/vehicles'),
          API.get('/trips'),
          API.get('/maintenance'),
        ]);
        setStats({
          vehicles: vRes.data.length,
          trips: tRes.data.length,
          maintenance: mRes.data.length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Total Vehicles',
      value: stats.vehicles,
      link: '/vehicles',
      color: 'from-primary-500 to-primary-700',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Total Trips',
      value: stats.trips,
      link: '/trips',
      color: 'from-accent-500 to-accent-700',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
    },
    {
      title: 'Maintenance Records',
      value: stats.maintenance,
      link: '/maintenance',
      color: 'from-dark-500 to-dark-700',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back, {user?.username}!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-dark-700 hover:border-primary-500/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">{card.title}</p>
                <p className="text-4xl font-bold text-white mt-2">{card.value}</p>
              </div>
              <div className={`w-14 h-14 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                {card.icon}
              </div>
            </div>
            <div className="mt-4 text-primary-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              View Details &rarr;
            </div>
          </Link>
        ))}
      </div>
      <div className="bg-dark-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-dark-700">
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/vehicles"
            className="bg-dark-900/50 hover:bg-dark-700/50 border border-dark-700 rounded-xl p-4 text-center transition-all duration-200 group"
          >
            <div className="text-primary-400 group-hover:text-primary-300 text-lg font-medium">Add Vehicle</div>
            <p className="text-gray-500 text-sm mt-1">Register a new vehicle</p>
          </Link>
          <Link
            to="/trips"
            className="bg-dark-900/50 hover:bg-dark-700/50 border border-dark-700 rounded-xl p-4 text-center transition-all duration-200 group"
          >
            <div className="text-accent-400 group-hover:text-accent-300 text-lg font-medium">Record Trip</div>
            <p className="text-gray-500 text-sm mt-1">Log a new trip</p>
          </Link>
          <Link
            to="/maintenance"
            className="bg-dark-900/50 hover:bg-dark-700/50 border border-dark-700 rounded-xl p-4 text-center transition-all duration-200 group"
          >
            <div className="text-primary-400 group-hover:text-primary-300 text-lg font-medium">Add Maintenance</div>
            <p className="text-gray-500 text-sm mt-1">Record maintenance</p>
          </Link>
          <Link
            to="/reports"
            className="bg-dark-900/50 hover:bg-dark-700/50 border border-dark-700 rounded-xl p-4 text-center transition-all duration-200 group"
          >
            <div className="text-accent-400 group-hover:text-accent-300 text-lg font-medium">View Reports</div>
            <p className="text-gray-500 text-sm mt-1">Generate reports</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
