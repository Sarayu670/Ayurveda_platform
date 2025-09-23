// server/routes/chatbot.js
const express = require('express');
const router = express.Router();

// In-memory chat storage (in production, use a database)
const chatSessions = {};

// Panchakarma knowledge base
const knowledgeBase = {
  therapies: {
    'abhyanga': {
      name: 'Abhyanga',
      description: 'Full-body warm oil massage that nourishes the skin, calms the nervous system, and promotes circulation.',
      benefits: ['Improves blood circulation', 'Reduces stress and anxiety', 'Nourishes skin', 'Balances Vata dosha', 'Promotes better sleep'],
      preparation: 'Light meal 2-3 hours before. Avoid heavy foods. Wear comfortable, disposable clothing.',
      aftercare: 'Rest for 30 minutes after treatment. Avoid cold drinks or food. Take a warm shower after 2-3 hours.',
      duration: '60-90 minutes'
    },
    'shirodhara': {
      name: 'Shirodhara',
      description: 'Continuous gentle pouring of warm oil over the forehead to calm the mind and nervous system.',
      benefits: ['Reduces stress and anxiety', 'Improves mental clarity', 'Promotes deep relaxation', 'Helps with insomnia', 'Balances Pitta and Vata'],
      preparation: 'Empty stomach preferred. Avoid caffeine 2 hours before. Remove jewelry and contact lenses.',
      aftercare: 'Keep head warm. Avoid washing hair for 24 hours. Rest and avoid strenuous activities.',
      duration: '45-60 minutes'
    },
    'pizhichil': {
      name: 'Pizhichil',
      description: 'Royal treatment combining oil massage with continuous pouring of warm oil over the body.',
      benefits: ['Rejuvenates the entire body', 'Improves joint mobility', 'Strengthens muscles', 'Enhances immunity'],
      preparation: 'Light breakfast recommended. Wear minimal, comfortable clothing.',
      aftercare: 'Rest for 45 minutes. Avoid cold and prefer warm foods. Gentle activities only.',
      duration: '75-90 minutes'
    },
    'kizhi': {
      name: 'Kizhi',
      description: 'Therapeutic massage using heated herbal poultices to reduce inflammation and pain.',
      benefits: ['Reduces inflammation', 'Relieves muscle and joint pain', 'Improves circulation', 'Detoxifies tissues'],
      preparation: 'Inform about any allergies. Light meal 2 hours before treatment.',
      aftercare: 'Keep treated areas warm. Avoid cold exposure. Drink warm water throughout the day.',
      duration: '45-60 minutes'
    },
    'udwarthanam': {
      name: 'Udwarthanam',
      description: 'Therapeutic powder massage for detoxification and weight management.',
      benefits: ['Aids weight loss', 'Improves metabolism', 'Reduces cellulite', 'Detoxifies skin', 'Balances Kapha dosha'],
      preparation: 'Avoid heavy meals 3 hours before. Drink plenty of water beforehand.',
      aftercare: 'Shower with lukewarm water after 30 minutes. Follow with light, warm meals.',
      duration: '30-45 minutes'
    }
  },
  
  diet: {
    general: 'During Panchakarma, eat warm, cooked, easily digestible foods. Favor sweet, sour, and salty tastes. Avoid cold, raw, processed, and spicy foods.',
    foods_to_eat: ['Cooked rice', 'Mung dal', 'Steamed vegetables', 'Ghee', 'Warm milk', 'Herbal teas', 'Seasonal fruits (cooked)'],
    foods_to_avoid: ['Cold drinks', 'Ice cream', 'Raw salads', 'Processed foods', 'Excess spices', 'Caffeine', 'Alcohol'],
    timing: 'Eat at regular times. Have your largest meal at midday when digestive fire is strongest.'
  },

  lifestyle: {
    sleep: 'Go to bed before 10 PM and wake up before sunrise. This aligns with natural circadian rhythms and supports healing.',
    exercise: 'Light yoga, walking, or gentle stretching 2-3 hours after treatments. Avoid vigorous exercise during the treatment period.',
    stress: 'Practice meditation, deep breathing, or gentle pranayama. Maintain a calm, peaceful environment.',
    hygiene: 'Use warm water for bathing. Avoid harsh soaps. Oil pulling with sesame oil is beneficial for oral health.'
  }
};

// Rule-based response system
const generateResponse = (message, patientId) => {
  const lowerMessage = message.toLowerCase().trim();
  
  // Greeting responses
  if (lowerMessage.match(/^(hi|hello|hey|namaste|good)/)) {
    return "Namaste! 🙏 I'm here to help you with your Panchakarma journey. You can ask me about therapies, diet recommendations, lifestyle tips, or preparation guidelines. What would you like to know?";
  }

  // Therapy-specific questions
  if (lowerMessage.includes('abhyanga')) {
    const therapy = knowledgeBase.therapies.abhyanga;
    return `🫖 **${therapy.name}**: ${therapy.description}\n\n**Benefits:**\n${therapy.benefits.map(b => `• ${b}`).join('\n')}\n\n**Preparation:** ${therapy.preparation}\n\n**Aftercare:** ${therapy.aftercare}\n\n**Duration:** ${therapy.duration}`;
  }

  if (lowerMessage.includes('shirodhara')) {
    const therapy = knowledgeBase.therapies.shirodhara;
    return `💧 **${therapy.name}**: ${therapy.description}\n\n**Benefits:**\n${therapy.benefits.map(b => `• ${b}`).join('\n')}\n\n**Preparation:** ${therapy.preparation}\n\n**Aftercare:** ${therapy.aftercare}\n\n**Duration:** ${therapy.duration}`;
  }

  if (lowerMessage.includes('pizhichil')) {
    const therapy = knowledgeBase.therapies.pizhichil;
    return `🛁 **${therapy.name}**: ${therapy.description}\n\n**Benefits:**\n${therapy.benefits.map(b => `• ${b}`).join('\n')}\n\n**Preparation:** ${therapy.preparation}\n\n**Aftercare:** ${therapy.aftercare}\n\n**Duration:** ${therapy.duration}`;
  }

  if (lowerMessage.includes('kizhi')) {
    const therapy = knowledgeBase.therapies.kizhi;
    return `🌿 **${therapy.name}**: ${therapy.description}\n\n**Benefits:**\n${therapy.benefits.map(b => `• ${b}`).join('\n')}\n\n**Preparation:** ${therapy.preparation}\n\n**Aftercare:** ${therapy.aftercare}\n\n**Duration:** ${therapy.duration}`;
  }

  if (lowerMessage.includes('udwarthanam')) {
    const therapy = knowledgeBase.therapies.udwarthanam;
    return `✨ **${therapy.name}**: ${therapy.description}\n\n**Benefits:**\n${therapy.benefits.map(b => `• ${b}`).join('\n')}\n\n**Preparation:** ${therapy.preparation}\n\n**Aftercare:** ${therapy.aftercare}\n\n**Duration:** ${therapy.duration}`;
  }

  // Diet questions
  if (lowerMessage.match(/(diet|food|eat|meal|nutrition)/)) {
    return `🍲 **Panchakarma Diet Guidelines:**\n\n**General Principle:** ${knowledgeBase.diet.general}\n\n**Foods to Include:**\n${knowledgeBase.diet.foods_to_eat.map(f => `• ${f}`).join('\n')}\n\n**Foods to Avoid:**\n${knowledgeBase.diet.foods_to_avoid.map(f => `• ${f}`).join('\n')}\n\n**Meal Timing:** ${knowledgeBase.diet.timing}`;
  }

  // Preparation questions
  if (lowerMessage.match(/(prepar|before|ready)/)) {
    return `📋 **General Preparation Guidelines:**\n\n• Eat light, easily digestible meals 2-3 hours before treatment\n• Avoid alcohol and caffeine\n• Wear comfortable, disposable clothing\n• Remove jewelry and accessories\n• Inform your practitioner about any health conditions or allergies\n• Arrive 15 minutes early to relax and settle in\n• Maintain a positive, calm mindset 🧘‍♀️`;
  }

  // Aftercare questions
  if (lowerMessage.match(/(after|care|post)/)) {
    return `🌿 **Post-Treatment Care:**\n\n• Rest for 30-45 minutes after treatment\n• Keep your body warm\n• Drink warm water throughout the day\n• Eat warm, cooked foods\n• Avoid cold drinks, air conditioning, and strenuous activities\n• Take a warm shower 2-3 hours after oil treatments\n• Practice gentle yoga or meditation\n• Maintain a peaceful environment at home`;
  }

  // Exercise questions
  if (lowerMessage.match(/(exercise|yoga|workout|physical)/)) {
    return `🧘‍♀️ **Exercise During Panchakarma:**\n\n${knowledgeBase.lifestyle.exercise}\n\n**Recommended Activities:**\n• Gentle yoga poses\n• Pranayama (breathing exercises)\n• Short walks in nature\n• Light stretching\n• Meditation\n\n**Avoid:**\n• Vigorous cardio\n• Heavy weightlifting\n• Competitive sports\n• Intense physical activities\n\nListen to your body and rest when needed! 🌙`;
  }

  // Sleep questions
  if (lowerMessage.match(/(sleep|rest|tired|bed)/)) {
    return `🌙 **Sleep & Rest Guidelines:**\n\n${knowledgeBase.lifestyle.sleep}\n\n**Tips for Better Sleep:**\n• Create a calm bedtime routine\n• Avoid screens 1 hour before bed\n• Practice gentle breathing exercises\n• Keep your bedroom cool and dark\n• Use lavender or chamomile aromatherapy\n• Avoid heavy meals before bedtime\n\nQuality sleep is essential for the healing process! 😴`;
  }

  // Booking/scheduling questions
  if (lowerMessage.match(/(book|schedule|appointment|session)/)) {
    return `📅 **Booking Information:**\n\nTo schedule your next session:\n• Contact our reception at the clinic\n• Use the booking tab in your patient dashboard\n• Call our helpline for immediate assistance\n\n**Best Times for Treatments:**\n• Morning: 9 AM - 12 PM (ideal for most therapies)\n• Afternoon: 2 PM - 5 PM (good for relaxation therapies)\n\nWe recommend maintaining regular intervals between sessions for optimal results! 📞`;
  }

  // Side effects questions
  if (lowerMessage.match(/(side|effect|reaction|feel|worse)/)) {
    return `⚠️ **Possible Reactions & What to Expect:**\n\n**Normal Responses:**\n• Mild fatigue or drowsiness\n• Increased urination\n• Slight emotional sensitivity\n• Deep relaxation\n• Improved sleep\n\n**When to Contact Your Practitioner:**\n• Severe discomfort or pain\n• Persistent nausea\n• Skin irritation or rashes\n• Unusual symptoms\n\n**Remember:** Some detox symptoms are normal as your body releases toxins. Stay hydrated and rest well! 💧`;
  }

  // Thank you responses
  if (lowerMessage.match(/(thank|thanks|grateful)/)) {
    return "You're very welcome! 🙏 I'm happy to help you on your wellness journey. Feel free to ask if you have any more questions about your Panchakarma treatments or Ayurvedic lifestyle practices. Wishing you health and harmony! 🌿✨";
  }

  // Default response for unrecognized queries
  return `🌿 I'd be happy to help you with information about:\n\n• **Therapies**: Abhyanga, Shirodhara, Pizhichil, Kizhi, Udwarthanam\n• **Diet & Nutrition**: What to eat during Panchakarma\n• **Preparation**: How to prepare for treatments\n• **Aftercare**: Post-treatment guidelines\n• **Lifestyle**: Exercise, sleep, and wellness tips\n• **Booking**: Scheduling appointments\n\nCould you please rephrase your question or ask about any of these topics? I'm here to support your healing journey! 🙏`;
};

// POST /api/chatbot/message - Send message to chatbot
router.post('/message', (req, res) => {
  try {
    const { patientId, message } = req.body;
    
    if (!patientId || !message) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: patientId and message'
      });
    }

    // Initialize chat session if it doesn't exist
    if (!chatSessions[patientId]) {
      chatSessions[patientId] = {
        messages: [],
        createdAt: new Date().toISOString()
      };
    }

    // Generate bot response
    const botResponse = generateResponse(message, patientId);
    
    const botMessage = {
      id: Date.now(),
      from: 'bot',
      text: botResponse,
      timestamp: new Date().toISOString()
    };

    // Store the conversation
    chatSessions[patientId].messages.push({
      id: Date.now() - 1,
      from: 'patient',
      text: message,
      timestamp: new Date().toISOString()
    });
    
    chatSessions[patientId].messages.push(botMessage);

    res.json({
      success: true,
      data: {
        botMessage,
        conversationId: patientId
      }
    });

  } catch (error) {
    console.error('Error processing chat message:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// GET /api/chatbot/history/:patientId - Get chat history
router.get('/history/:patientId', (req, res) => {
  try {
    const { patientId } = req.params;
    
    const chatSession = chatSessions[patientId];
    
    if (!chatSession) {
      return res.json({
        success: true,
        data: {
          messages: [],
          conversationId: patientId
        }
      });
    }

    res.json({
      success: true,
      data: {
        messages: chatSession.messages,
        conversationId: patientId,
        createdAt: chatSession.createdAt
      }
    });

  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;