const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  age: { type: Number },
  class: { type: String },
  school: { type: String },
  city: { type: String },
  state: { type: String },
  preferredLanguage: { type: String, default: 'English' },
  academicScores: { type: Object, default: {} },
  interests: [{ type: String }],
  goals: [{ type: String }],
}, { timestamps: true });

const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema);
module.exports = StudentProfile;
