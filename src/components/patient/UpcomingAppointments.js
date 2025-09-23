// frontend/src/components/patient/UpcomingAppointments.js
import React from 'react';

const UpcomingAppointments = () => {
  // Mock upcoming appointments data
  const upcomingAppointments = [
    {
      id: 1,
      date: '2024-01-25',
      time: '10:00 AM',
      therapy: 'Abhyanga',
      practitioner: 'Dr. Priya Sharma',
      duration: '60 min',
      status: 'confirmed',
      preparation: 'Light breakfast recommended',
      color: 'green'
    },
    {
      id: 2,
      date: '2024-01-27',
      time: '11:30 AM',
      therapy: 'Shirodhara',
      practitioner: 'Dr. Rajesh Kumar',
      duration: '45 min',
      status: 'confirmed',
      preparation: 'Empty stomach preferred',
      color: 'blue'
    },
    {
      id: 3,
      date: '2024-01-29',
      time: '2:00 PM',
      therapy: 'Kizhi',
      practitioner: 'Dr. Priya Sharma',
      duration: '50 min',
      status: 'pending',
      preparation: 'Wear comfortable clothing',
      color: 'purple'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rescheduled':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTherapyIcon = (therapy) => {
    const icons = {
      'Abhyanga': '🫖',
      'Shirodhara': '💧',
      'Kizhi': '🌿',
      'Pizhichil': '🛁',
      'Udwarthanam': '✨'
    };
    return icons[therapy] || '🧘‍♀️';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        weekday: 'short'
      });
    }
  };

  const getDaysUntil = (dateString) => {
    const appointmentDate = new Date(dateString);
    const today = new Date();
    const diffTime = appointmentDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
          <span className="text-xl mr-2">📅</span>
          Upcoming Sessions
        </h3>
        <button className="text-sm text-green-600 hover:text-green-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {upcomingAppointments.map((appointment, index) => {
          const daysUntil = getDaysUntil(appointment.date);
          const isNext = index === 0;

          return (
            <div
              key={appointment.id}
              className={`relative border rounded-lg p-4 transition-all hover:shadow-md ${
                isNext 
                  ? 'border-green-200 bg-green-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute -left-3 top-6">
                <div
                  className={`w-3 h-3 rounded-full border-2 border-white shadow-sm ${
                    isNext 
                      ? 'bg-green-500' 
                      : appointment.status === 'confirmed' 
                      ? 'bg-blue-500' 
                      : 'bg-yellow-500'
                  }`}
                ></div>
              </div>

              {/* Timeline line (except for last item) */}
              {index < upcomingAppointments.length - 1 && (
                <div className="absolute -left-2.5 top-9 w-0.5 h-16 bg-gray-300"></div>
              )}

              <div className="ml-2">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{getTherapyIcon(appointment.therapy)}</span>
                    <h4 className="font-semibold text-gray-800">
                      {appointment.therapy}
                    </h4>
                    {isNext && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                        Next
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                </div>

                {/* Date and Time */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="font-medium">
                      {formatDate(appointment.date)}
                    </span>
                    <span>{appointment.time}</span>
                    <span>({appointment.duration})</span>
                  </div>
                  {daysUntil <= 7 && (
                    <span className="text-xs text-green-600 font-medium">
                      {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                    </span>
                  )}
                </div>

                {/* Practitioner */}
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Dr:</span> {appointment.practitioner}
                </div>

                {/* Preparation note */}
                <div className="text-xs text-gray-500 bg-white rounded p-2 border">
                  <span className="font-medium">💡 Preparation:</span> {appointment.preparation}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            📞 Call Center
          </button>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            🔄 Reschedule
          </button>
          <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
            📝 Add Notes
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpcomingAppointments;