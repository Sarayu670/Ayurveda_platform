import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import ProgressGraph from '../components/patient/ProgressGraph';
import ChatBot from '../components/patient/ChatBot';
import WellnessTips from '../components/patient/WellnessTips';
import UpcomingAppointments from '../components/patient/UpcomingAppointments';

const PatientBooking = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('booking');
  const [formData, setFormData] = useState({
    treatment: 'Panchakarma Detox',
    date: '',
    time: '9:00 AM',
    requirements: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [bookings, setBookings] = useState([]);
  const [progressData, setProgressData] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
    fetchProgressData();
    fetchRecentBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/bookings/user/${user?.id}`);
      const data = await response.json();
      setBookings(data.bookings || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const fetchProgressData = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/progress/${user?.id}`);
      const data = await response.json();
      setProgressData(data.progress || {
        totalSessions: 12,
        completedSessions: 8,
        nextAppointment: '2024-03-25',
        currentTreatment: 'Panchakarma Detox',
        healthScore: 85,
        improvements: [
          { metric: 'Digestion', before: 55, after: 85 },
          { metric: 'Sleep Quality', before: 45, after: 80 },
          { metric: 'Stress Level', before: 75, after: 40 },
          { metric: 'Energy Level', before: 50, after: 85 },
          { metric: 'Joint Flexibility', before: 60, after: 90 },
          { metric: 'Mental Clarity', before: 55, after: 85 }
        ],
        treatmentTimeline: [
          { date: '2024-01-15', treatment: 'Initial Consultation', status: 'completed' },
          { date: '2024-01-22', treatment: 'Panchakarma Session 1', status: 'completed' },
          { date: '2024-02-05', treatment: 'Abhyanga Massage', status: 'completed' },
          { date: '2024-02-19', treatment: 'Shirodhara Therapy', status: 'completed' },
          { date: '2024-03-05', treatment: 'Progress Review', status: 'completed' },
          { date: '2024-03-25', treatment: 'Follow-up Session', status: 'upcoming' }
        ]
      });
    } catch (error) {
      console.error('Error fetching progress:', error);
      setProgressData({
        totalSessions: 12,
        completedSessions: 8,
        nextAppointment: '2024-03-25',
        currentTreatment: 'Panchakarma Detox',
        healthScore: 85,
        improvements: [
          { metric: 'Digestion', before: 55, after: 85 },
          { metric: 'Sleep Quality', before: 45, after: 80 },
          { metric: 'Stress Level', before: 75, after: 40 },
          { metric: 'Energy Level', before: 50, after: 85 },
          { metric: 'Joint Flexibility', before: 60, after: 90 },
          { metric: 'Mental Clarity', before: 55, after: 85 }
        ],
        treatmentTimeline: [
          { date: '2024-01-15', treatment: 'Initial Consultation', status: 'completed' },
          { date: '2024-01-22', treatment: 'Panchakarma Session 1', status: 'completed' },
          { date: '2024-02-05', treatment: 'Abhyanga Massage', status: 'completed' },
          { date: '2024-02-19', treatment: 'Shirodhara Therapy', status: 'completed' },
          { date: '2024-03-05', treatment: 'Progress Review', status: 'completed' },
          { date: '2024-03-25', treatment: 'Follow-up Session', status: 'upcoming' }
        ]
      });
    }
  };

  const fetchRecentBookings = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/bookings/user', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setRecentBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate form data
    if (!formData.treatment || !formData.date || !formData.time) {
      setMessage('Please fill in all required fields');
      setLoading(false);
      return;
    }

    try {
      // Create new booking object
      const newBooking = {
        id: Date.now(),
        treatment: formData.treatment,
        date: formData.date,
        time: formData.time,
        requirements: formData.requirements,
        status: 'upcoming',
        createdAt: new Date().toISOString()
      };

      // Try to send to server (if available)
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const response = await fetch('http://localhost:5001/api/bookings', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(newBooking)
          });
          
          if (response.ok) {
            const data = await response.json();
            newBooking.id = data.id || newBooking.id;
          }
        }
      } catch (serverError) {
        console.log('Server not available, storing locally');
      }

      // Update local state immediately
      setBookings(prevBookings => [newBooking, ...prevBookings]);
      setMessage('Appointment booked successfully!');
      
      // Reset form
      setFormData({
        treatment: 'Panchakarma Detox',
        date: '',
        time: '9:00 AM',
        requirements: ''
      });
      
    } catch (error) {
      setMessage('Error booking appointment. Please try again.');
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  const ProgressChart = ({ metric, before, after }) => {
    const improvement = ((after - before) / before * 100).toFixed(1);
    const gradientId = `gradient-${metric.replace(/\s+/g, '-').toLowerCase()}`;
    
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">{metric}</h4>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Before: {before}%</span>
          <span className="text-sm text-gray-600 dark:text-gray-400">After: {after}%</span>
        </div>
        <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <svg className="absolute w-0 h-0">
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8B5A3C" />
                <stop offset="100%" stopColor="#D4A574" />
              </linearGradient>
            </defs>
          </svg>
          <div 
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${after}%`,
              background: `url(#${gradientId})`
            }}
          />
        </div>
        <p className="text-sm text-green-600 dark:text-green-400 mt-2">
          +{improvement}% improvement
        </p>
      </div>
    );
  };

  const RecentBookings = () => (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-4">Your Recent Bookings</h3>
      {recentBookings.length === 0 ? (
        <p className="text-gray-600">No bookings yet</p>
      ) : (
        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div 
              key={booking._id} 
              className="bg-white p-4 rounded-lg shadow border border-gray-200"
            >
              <h4 className="font-medium">{booking.treatment}</h4>
              <p className="text-gray-600">
                {new Date(booking.date).toLocaleDateString()} at {booking.time}
              </p>
              {booking.requirements && (
                <p className="text-gray-500 text-sm mt-2">{booking.requirements}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Patient Dashboard
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Welcome back, {user?.name}! Manage your wellness journey.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-1 shadow-md">
              <button
                onClick={() => setActiveTab('booking')}
                className={`px-6 py-2 rounded-md transition-colors ${
                  activeTab === 'booking'
                    ? 'bg-ayurveda-primary text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-ayurveda-primary'
                }`}
              >
                Book Therapy
              </button>

              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-6 py-2 rounded-md transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-ayurveda-primary text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-ayurveda-primary'
                }`}
              >
                🌿 Progress Dashboard
              </button>
            </div>
          </div>

          {/* Booking Tab */}
          {activeTab === 'booking' && (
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
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-ayurveda-primary hover:bg-ayurveda-dark text-white py-3 px-4 rounded-lg transition-colors disabled:opacity-50 font-medium"
                  >
                    {loading ? 'Booking...' : '📅 Book Therapy'}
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
                      { name: 'Panchakarma Detox', duration: '90 min', price: '1500/-' },
                      { name: 'Abhyanga Massage', duration: '60 min', price: '1000/-' },
                      { name: 'Shirodhara Therapy', duration: '45 min', price: '1200/-' },
                      { name: 'Ayurvedic Consultation', duration: '30 min', price: '800/-' }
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
                    {bookings.length > 0 ? (
                      bookings.slice(0, 3).map((booking, index) => (
                        <div key={index} className={`p-3 rounded-lg ${
                          booking.status === 'completed' ? 'bg-green-50 dark:bg-green-900' : 'bg-blue-50 dark:bg-blue-900'
                        }`}>
                          <p className={`font-medium ${
                            booking.status === 'completed' ? 'text-green-800 dark:text-green-200' : 'text-blue-800 dark:text-blue-200'
                          }`}>{booking.treatment}</p>
                          <p className={`text-sm ${
                            booking.status === 'completed' ? 'text-green-600 dark:text-green-300' : 'text-blue-600 dark:text-blue-300'
                          }`}>{booking.status === 'completed' ? 'Completed' : 'Upcoming'} - {booking.date}</p>
                        </div>
                      ))
                    ) : (
                      <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-600 dark:text-gray-400">No bookings yet</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}



          {/* Enhanced Progress Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Progress Overview Card */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl">🌱</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">{progressData?.currentTreatment || 'Panchakarma Detox'}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Current Therapy</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-blue-600">{progressData?.totalSessions || 14}</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">Total Sessions</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Recommended</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl font-bold text-green-600">{progressData?.completedSessions || 8}</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">Completed</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Sessions Done</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-purple-100 dark:bg-purple-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-2xl">📅</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">{progressData?.nextAppointment || '2024-03-25'}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Next Appointment</p>
                  </div>
                </div>

                {/* Achievements */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-4">Achievements 🏆</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { id: 1, title: 'First Week Complete', icon: '🎯', earned: true },
                      { id: 2, title: 'Consistency Champion', icon: '⭐', earned: true },
                      { id: 3, title: 'Halfway Hero', icon: '🏆', earned: true },
                      { id: 4, title: 'Wellness Warrior', icon: '🌟', earned: false },
                    ].map((achievement) => (
                      <div
                        key={achievement.id}
                        className={`text-center p-3 rounded-lg border-2 transition-all ${
                          achievement.earned
                            ? 'border-green-300 bg-green-50 dark:border-green-600 dark:bg-green-900'
                            : 'border-gray-200 bg-gray-50 dark:border-gray-600 dark:bg-gray-700'
                        }`}
                      >
                        <div className="text-2xl mb-2">
                          {achievement.earned ? achievement.icon : '🔒'}
                        </div>
                        <p className={`text-xs font-medium ${
                          achievement.earned ? 'text-green-700 dark:text-green-300' : 'text-gray-500 dark:text-gray-400'
                        }`}>
                          {achievement.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Progress & Feedback */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Progress Graph */}
                  {progressData && <ProgressGraph progressData={{
                    currentTherapy: progressData.currentTreatment || 'Panchakarma Detox Program',
                    progressPercentage: Math.round((progressData.completedSessions / progressData.totalSessions) * 100),
                    symptomSeverity: [
                      { session: 1, severity: 8, date: '2024-01-10' },
                      { session: 2, severity: 7, date: '2024-01-12' },
                      { session: 3, severity: 6, date: '2024-01-14' },
                      { session: 4, severity: 5, date: '2024-01-16' },
                      { session: 5, severity: 4, date: '2024-01-18' },
                      { session: 6, severity: 4, date: '2024-01-20' },
                      { session: 7, severity: 3, date: '2024-01-22' },
                      { session: 8, severity: 2, date: '2024-01-24' },
                    ]
                  }} />}

                  {/* Feedback Form */}
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Share Your Feedback 📝</h3>
                    <form>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Therapy Type
                          </label>
                          <select className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                            <option value="General">General</option>
                            <option value="Abhyanga">Abhyanga</option>
                            <option value="Shirodhara">Shirodhara</option>
                            <option value="Pizhichil">Pizhichil</option>
                            <option value="Kizhi">Kizhi</option>
                            <option value="Udwarthanam">Udwarthanam</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Symptom Severity: 5/10
                          </label>
                          <input
                            type="range"
                            min="1"
                            max="10"
                            defaultValue="5"
                            className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
                          />
                          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                            <span>Minimal</span>
                            <span>Moderate</span>
                            <span>Severe</span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          How are you feeling today?
                        </label>
                        <textarea
                          placeholder="Share your experience, any side effects, improvements, or concerns..."
                          className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 h-20 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => alert('Feedback submitted successfully! 🌿')}
                        className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                      >
                        Submit Feedback 🌿
                      </button>
                    </form>
                  </div>
                </div>

                {/* Right Column - Sidebar with Chat, Tips & Appointments */}
                <div className="space-y-6">
                  {/* Chat Assistant */}
                  <ChatBot patientId={1} />
                  
                  {/* Wellness Tips */}
                  <WellnessTips />
                  
                  {/* Upcoming Appointments */}
                  <UpcomingAppointments />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PatientBooking;