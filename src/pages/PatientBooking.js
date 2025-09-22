import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const PatientBooking = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    treatment: 'Panchakarma Detox',
    date: '',
    time: '9:00 AM',
    requirements: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5001/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: user.id })
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Appointment booked successfully!');
        setFormData({ treatment: 'Panchakarma Detox', date: '', time: '9:00 AM', requirements: '' });
      }
    } catch (error) {
      setMessage('Error booking appointment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Book Your Therapy Session
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Welcome back, {user?.name}! Schedule your personalized Ayurvedic treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Booking Form */}
            <div className="card">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Schedule Appointment
              </h2>
              <form className="space-y-4" onSubmit={handleSubmit}>
                {message && (
                  <div className={`p-3 rounded-lg ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message}
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Treatment Type
                  </label>
                  <select name="treatment" value={formData.treatment} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>Panchakarma Detox</option>
                    <option>Abhyanga Massage</option>
                    <option>Shirodhara Therapy</option>
                    <option>Consultation</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Preferred Date
                  </label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Preferred Time
                  </label>
                  <select name="time" value={formData.time} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>9:00 AM</option>
                    <option>11:00 AM</option>
                    <option>2:00 PM</option>
                    <option>4:00 PM</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Special Requirements
                  </label>
                  <textarea 
                    rows="3"
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    placeholder="Any specific health concerns or preferences..."
                  ></textarea>
                </div>
                
                <button type="submit" disabled={loading} className="w-full btn-primary disabled:opacity-50">
                  {loading ? 'Booking...' : 'Book Appointment'}
                </button>
              </form>
            </div>

            {/* Available Treatments */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Popular Treatments
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'Panchakarma Detox', duration: '90 min', price: '$150' },
                    { name: 'Abhyanga Massage', duration: '60 min', price: '$100' },
                    { name: 'Shirodhara Therapy', duration: '45 min', price: '$120' },
                    { name: 'Ayurvedic Consultation', duration: '30 min', price: '$80' }
                  ].map((treatment, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{treatment.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{treatment.duration}</p>
                      </div>
                      <span className="font-semibold text-ayurveda-primary">{treatment.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Your Recent Bookings
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 dark:bg-green-900 rounded-lg">
                    <p className="font-medium text-green-800 dark:text-green-200">Abhyanga Massage</p>
                    <p className="text-sm text-green-600 dark:text-green-300">Completed - March 15, 2024</p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
                    <p className="font-medium text-blue-800 dark:text-blue-200">Consultation</p>
                    <p className="text-sm text-blue-600 dark:text-blue-300">Upcoming - March 25, 2024</p>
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

export default PatientBooking;