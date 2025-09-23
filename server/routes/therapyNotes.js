// server/routes/therapyNotes.js
const express = require('express');
const router = express.Router();

// Mock therapy notes and progress data
const mockProgressData = {
  1: {
    currentTherapy: 'Panchakarma Detox Program',
    totalSessions: 14,
    completedSessions: 8,
    nextAppointment: '2024-01-25',
    progressPercentage: 57,
    healthScore: 85,
    symptomSeverity: [
      { session: 1, severity: 8, date: '2024-01-10' },
      { session: 2, severity: 7, date: '2024-01-12' },
      { session: 3, severity: 6, date: '2024-01-14' },
      { session: 4, severity: 5, date: '2024-01-16' },
      { session: 5, severity: 4, date: '2024-01-18' },
      { session: 6, severity: 4, date: '2024-01-20' },
      { session: 7, severity: 3, date: '2024-01-22' },
      { session: 8, severity: 2, date: '2024-01-24' },
    ],
    achievements: [
      { id: 1, title: 'First Week Complete', icon: '🎯', earned: true },
      { id: 2, title: 'Consistency Champion', icon: '⭐', earned: true },
      { id: 3, title: 'Halfway Hero', icon: '🏆', earned: true },
      { id: 4, title: 'Wellness Warrior', icon: '🌟', earned: false },
    ],
    therapyLogs: [
      {
        id: 1,
        date: '2024-01-24',
        therapyType: 'Abhyanga',
        practitionerNotes: 'Patient responded well to sesame oil massage. Vata dosha balancing observed.',
        patientFeedback: 'Felt deeply relaxed and energized'
      },
      {
        id: 2,
        date: '2024-01-22',
        therapyType: 'Shirodhara',
        practitionerNotes: 'Continuous oil pouring on forehead for 30 minutes. Good stress relief.',
        patientFeedback: 'Mind felt calm, improved sleep quality'
      },
      {
        id: 3,
        date: '2024-01-20',
        therapyType: 'Kizhi',
        practitionerNotes: 'Herbal poultice massage showed good results for joint stiffness.',
        patientFeedback: 'Joints feel more flexible, pain reduced significantly'
      }
    ]
  }
};

// GET /api/therapy-notes/:patientId - Fetch patient progress data
router.get('/:patientId', (req, res) => {
  try {
    const { patientId } = req.params;
    const progressData = mockProgressData[patientId];
    
    if (!progressData) {
      return res.status(404).json({
        success: false,
        message: 'Patient progress data not found'
      });
    }

    res.json({
      success: true,
      data: progressData
    });
  } catch (error) {
    console.error('Error fetching progress data:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// POST /api/therapy-notes/feedback - Submit patient feedback
router.post('/feedback', (req, res) => {
  try {
    const { patientId, therapyType, symptomSeverity, notes } = req.body;
    
    // Validate required fields
    if (!patientId || !therapyType || !notes) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: patientId, therapyType, and notes are required'
      });
    }

    // In a real app, you would save this to a database
    console.log('Patient feedback received:', {
      patientId,
      therapyType,
      symptomSeverity,
      notes,
      timestamp: new Date().toISOString()
    });

    // Add the new feedback to mock data
    if (mockProgressData[patientId]) {
      const newLog = {
        id: mockProgressData[patientId].therapyLogs.length + 1,
        date: new Date().toISOString().split('T')[0],
        therapyType,
        practitionerNotes: 'Patient feedback recorded',
        patientFeedback: notes
      };
      
      mockProgressData[patientId].therapyLogs.unshift(newLog);
      
      // Update symptom severity data
      const newSession = {
        session: mockProgressData[patientId].symptomSeverity.length + 1,
        severity: parseInt(symptomSeverity),
        date: new Date().toISOString().split('T')[0]
      };
      mockProgressData[patientId].symptomSeverity.push(newSession);
    }

    res.json({
      success: true,
      message: 'Feedback submitted successfully',
      data: {
        feedbackId: Date.now(),
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;