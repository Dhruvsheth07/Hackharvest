const mongoose = require('mongoose');

// Interest Question Model
const interestQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{
    text: { type: String, required: true },
    category: { type: String, required: true }, // e.g., 'Technology', 'Healthcare'
  }],
}, { timestamps: true });

// Aptitude Question Model
const aptitudeQuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Numerical', 'Logical', 'Verbal', 'Spatial']
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium'
  }
}, { timestamps: true });

// Assessment Attempt Model (Stores an in-progress or completed attempt)
const assessmentAttemptSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  interestAnswers: [{
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'InterestQuestion' },
    selectedCategory: { type: String }
  }],
  aptitudeAnswers: [{
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'AptitudeQuestion' },
    selectedAnswer: { type: String }
  }],
  status: {
    type: String,
    enum: ['In Progress', 'Completed'],
    default: 'In Progress'
  }
}, { timestamps: true });

// Final Assessment Result Model
const assessmentResultSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  interestScores: { type: Object, default: {} }, // e.g. { Technology: 5, Healthcare: 2 }
  aptitudeScores: { 
    Numerical: { type: Number, default: 0 },
    Logical: { type: Number, default: 0 },
    Verbal: { type: Number, default: 0 },
    Spatial: { type: Number, default: 0 },
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const InterestQuestion = mongoose.model('InterestQuestion', interestQuestionSchema);
const AptitudeQuestion = mongoose.model('AptitudeQuestion', aptitudeQuestionSchema);
const AssessmentAttempt = mongoose.model('AssessmentAttempt', assessmentAttemptSchema);
const AssessmentResult = mongoose.model('AssessmentResult', assessmentResultSchema);

module.exports = {
  InterestQuestion,
  AptitudeQuestion,
  AssessmentAttempt,
  AssessmentResult
};
