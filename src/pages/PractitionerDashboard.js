import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const PractitionerDashboard = () => {
  const { user } = useAuth();

  const todayAppointments = [
    { time: '9:00 AM', patient: 'Rahul Sharma', treatment: 'Panchakarma Consultation', status: 'confirmed' },
    { time: '11:00 AM', patient: 'Priya Patel', treatment: 'Abhyanga Massage', status: 'confirmed' },
    { time: '2:00 PM', patient: 'Amit Kumar', treatment: 'Shirodhara Therapy', status: 'pending' },
    { time: '4:00 PM', patient: 'Sunita Devi', treatment: 'Follow-up Consultation', status: 'confirmed' }
  ];

  const stats = [
    { title: 'Today\'s Appointments', value: '4', color: 'bg-blue-500' },
    { title: 'This Week', value: '28', color: 'bg-green-500' },
    { title: 'Total Patients', value: '156', color: 'bg-purple-500' },
    { title: 'Rating', value: '4.8', color: 'bg-orange-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Practitioner Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Welcome back, Dr. {user?.name}! Here's your schedule for today.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center">
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <span className="text-white font-bold text-lg">
                      {stat.value}
                    </span>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {stat.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Today's Schedule */}
            <div className="lg:col-span-2 card">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Today's Appointments
              </h2>
              <div className="space-y-4">
                {todayAppointments.map((appointment, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-lg font-semibold text-ayurveda-primary">
                          {appointment.time}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {appointment.patient}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {appointment.treatment}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        appointment.status === 'confirmed' 
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      }`}>
                        {appointment.status}
                      </span>
                      <button className="text-ayurveda-primary hover:text-ayurveda-dark">
                        View
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions & Patient Notes */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button className="w-full p-3 bg-ayurveda-primary text-white rounded-lg hover:bg-ayurveda-dark transition-colors">
                    Add Patient Notes
                  </button>
                  <button className="w-full p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    Schedule Appointment
                  </button>
                  <button className="w-full p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                    View Patient History
                  </button>
                  <button className="w-full p-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                    Generate Prescription
                  </button>
                </div>
              </div>

              {/* Recent Patient Notes */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Recent Notes
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      Rahul Sharma
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Responded well to Panchakarma treatment. Continue with current regimen.
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                      2 days ago
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      Priya Patel
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Stress levels reduced after Shirodhara sessions. Recommend meditation.
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                      3 days ago
                    </p>
                  </div>
                </div>
              </div>

              {/* Treatment Statistics */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  This Month
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Consultations</span>
                    <span className="font-semibold text-gray-900 dark:text-white">45</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Panchakarma</span>
                    <span className="font-semibold text-gray-900 dark:text-white">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Massages</span>
                    <span className="font-semibold text-gray-900 dark:text-white">28</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Follow-ups</span>
                    <span className="font-semibold text-gray-900 dark:text-white">18</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PractitionerDashboard;