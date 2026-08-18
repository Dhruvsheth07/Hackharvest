const express = require('express');
const { 
  sendCounsellingMessage, 
  getConversation, 
  clearConversation 
} = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // All AI counselling endpoints require student authentication

router.post('/counsellor', sendCounsellingMessage);
router.get('/conversation', getConversation);
router.delete('/conversation', clearConversation);

module.exports = router;
