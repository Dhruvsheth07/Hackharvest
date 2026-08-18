const express = require('express');
const { 
  getAllCareers, 
  getCareerById, 
  getRecommendations 
} = require('../controllers/careerController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/recommendations', protect, getRecommendations);
router.get('/', protect, getAllCareers);
router.get('/:id', protect, getCareerById);

module.exports = router;
