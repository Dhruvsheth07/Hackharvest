const SavedCareer = require('../models/SavedCareer');
const Career = require('../models/Career');

// 1. Save / Bookmark a career
const saveCareer = async (req, res) => {
  try {
    const { careerId, notes } = req.body;
    const userId = req.user._id;

    if (!careerId) {
      return res.status(400).json({ message: 'Career ID is required' });
    }

    const career = await Career.findById(careerId);
    if (!career) {
      return res.status(404).json({ message: 'Career not found' });
    }

    // Check if already saved
    let saved = await SavedCareer.findOne({ userId, careerId });
    if (saved) {
      return res.status(200).json({ message: 'Career already saved', savedCareer: saved });
    }

    saved = await SavedCareer.create({
      userId,
      careerId,
      notes: notes || '',
    });

    const populated = await SavedCareer.findById(saved._id).populate('careerId');
    res.status(201).json(populated);
  } catch (error) {
    console.error('Error saving career:', error);
    res.status(500).json({ message: 'Failed to save career' });
  }
};

// 2. Get all saved careers for logged in user
const getSavedCareers = async (req, res) => {
  try {
    const userId = req.user._id;
    const savedCareers = await SavedCareer.find({ userId })
      .populate('careerId')
      .sort({ createdAt: -1 });

    res.json(savedCareers);
  } catch (error) {
    console.error('Error fetching saved careers:', error);
    res.status(500).json({ message: 'Failed to fetch saved careers' });
  }
};

// 3. Remove a saved career (accepts either SavedCareer _id or careerId)
const removeSavedCareer = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    // Try finding by SavedCareer _id first, then by careerId
    let deleted = await SavedCareer.findOneAndDelete({ _id: id, userId });
    if (!deleted) {
      deleted = await SavedCareer.findOneAndDelete({ careerId: id, userId });
    }

    if (!deleted) {
      return res.status(404).json({ message: 'Saved career not found' });
    }

    res.json({ message: 'Career removed from saved list', id: deleted._id, careerId: deleted.careerId });
  } catch (error) {
    console.error('Error removing saved career:', error);
    res.status(500).json({ message: 'Failed to remove saved career' });
  }
};

module.exports = {
  saveCareer,
  getSavedCareers,
  removeSavedCareer
};
