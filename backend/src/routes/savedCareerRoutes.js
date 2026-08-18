const express = require('express');
const {
  saveCareer,
  getSavedCareers,
  removeSavedCareer
} = require('../controllers/savedCareerController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // All saved career routes require authentication

router.post('/', saveCareer);
router.get('/', getSavedCareers);
router.delete('/:id', removeSavedCareer);

module.exports = router;
