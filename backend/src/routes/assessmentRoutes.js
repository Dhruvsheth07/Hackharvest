const express = require('express');
const { 
  getInterestQuestions, 
  getAptitudeQuestions, 
  submitAssessment, 
  getAssessmentResults 
} = require('../controllers/assessmentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/interest-questions', protect, getInterestQuestions);
router.get('/aptitude-questions', protect, getAptitudeQuestions);
router.post('/submit', protect, submitAssessment);
router.get('/results', protect, getAssessmentResults);

module.exports = router;
