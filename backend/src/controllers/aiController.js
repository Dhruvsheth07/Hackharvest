const Conversation = require('../models/Conversation');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const { AssessmentResult } = require('../models/Assessment');
const Career = require('../models/Career');
const { searchKnowledge } = require('../services/knowledgeService');
const { generateCounsellingResponse } = require('../services/aiService');

// 1. Send message to AI Counsellor
const sendCounsellingMessage = async (req, res) => {
  try {
    const { message, selectedCareerId } = req.body;
    const studentId = req.user._id;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message content is required' });
    }

    // Fetch student's profile & assessment results
    const [user, profile, assessment] = await Promise.all([
      User.findById(studentId),
      StudentProfile.findOne({ userId: studentId }),
      AssessmentResult.findOne({ studentId }).sort({ createdAt: -1 })
    ]);

    // Fetch or create conversation thread
    let conversation = await Conversation.findOne({ studentId });
    if (!conversation) {
      conversation = await Conversation.create({
        studentId,
        messages: [],
        selectedCareer: selectedCareerId || null
      });
    } else if (selectedCareerId) {
      conversation.selectedCareer = selectedCareerId;
    }

    // Get selected career details if any
    let careerContext = null;
    if (conversation.selectedCareer) {
      careerContext = await Career.findById(conversation.selectedCareer);
    }

    // Fetch top 3 recommended careers for student
    const allCareers = await Career.find({}).lean();
    let recommendedCareers = [];
    if (assessment) {
      // Calculate quick match score
      recommendedCareers = allCareers.map(c => {
        let aptMatch = 0;
        const aptScores = assessment.aptitudeScores || {};
        ['Numerical', 'Logical', 'Verbal', 'Spatial'].forEach(cat => {
          const reqVal = c.requiredAptitude?.[cat] || 0;
          const studVal = aptScores[cat] || 0;
          if (reqVal === 0) aptMatch += 100;
          else aptMatch += Math.min(100, (studVal / reqVal) * 100);
        });
        return { career: c, score: aptMatch / 4 };
      }).sort((a, b) => b.score - a.score).slice(0, 3);
    }

    // RAG: Search knowledge base
    const retrievedKnowledge = await searchKnowledge(message, conversation.selectedCareer);

    // Call AI Service
    const aiReply = await generateCounsellingResponse({
      studentProfile: { ...profile?.toObject(), name: user.name },
      assessmentResults: assessment,
      recommendedCareers,
      careerContext,
      conversation: conversation.messages,
      retrievedKnowledge,
      studentQuestion: message
    });

    // Append to conversation
    conversation.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });
    conversation.messages.push({
      role: 'assistant',
      content: aiReply,
      timestamp: new Date()
    });

    await conversation.save();

    res.json({
      reply: aiReply,
      conversation
    });
  } catch (error) {
    console.error('Error in sendCounsellingMessage:', error);
    res.status(500).json({ message: 'Failed to process counselling request' });
  }
};

// 2. Get active conversation and student summary profile
const getConversation = async (req, res) => {
  try {
    const studentId = req.user._id;

    const [user, profile, assessment, allCareers] = await Promise.all([
      User.findById(studentId),
      StudentProfile.findOne({ userId: studentId }),
      AssessmentResult.findOne({ studentId }).sort({ createdAt: -1 }),
      Career.find({}).lean()
    ]);

    let conversation = await Conversation.findOne({ studentId }).populate('selectedCareer');

    // Build student career profile summary for left panel
    let topRecommendations = [];
    if (assessment) {
      topRecommendations = allCareers.map(c => {
        let aptMatch = 0;
        const aptScores = assessment.aptitudeScores || {};
        ['Numerical', 'Logical', 'Verbal', 'Spatial'].forEach(cat => {
          const reqVal = c.requiredAptitude?.[cat] || 0;
          const studVal = aptScores[cat] || 0;
          if (reqVal === 0) aptMatch += 100;
          else aptMatch += Math.min(100, (studVal / reqVal) * 100);
        });
        return { career: c, matchScore: Math.round(aptMatch / 4) };
      }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
    }

    res.json({
      conversation: conversation || { messages: [], selectedCareer: null },
      studentSummary: {
        name: user.name,
        aptitudeScores: assessment?.aptitudeScores || null,
        interestScores: assessment?.interestScores || {},
        topRecommendations,
        hasAssessment: !!assessment
      }
    });
  } catch (error) {
    console.error('Error fetching conversation:', error);
    res.status(500).json({ message: 'Failed to fetch conversation' });
  }
};

// 3. Reset conversation history
const clearConversation = async (req, res) => {
  try {
    const studentId = req.user._id;
    await Conversation.findOneAndUpdate(
      { studentId },
      { $set: { messages: [] } },
      { new: true }
    );
    res.json({ message: 'Conversation history reset successfully' });
  } catch (error) {
    console.error('Error clearing conversation:', error);
    res.status(500).json({ message: 'Failed to reset conversation' });
  }
};

module.exports = {
  sendCounsellingMessage,
  getConversation,
  clearConversation
};
