const mongoose = require('mongoose');

const savedCareerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  careerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Career',
    required: true,
  },
  notes: {
    type: String,
    default: '',
  }
}, { timestamps: true });

// Prevent duplicate saves by the same user
savedCareerSchema.index({ userId: 1, careerId: 1 }, { unique: true });

const SavedCareer = mongoose.model('SavedCareer', savedCareerSchema);
module.exports = SavedCareer;
