const mongoose = require('mongoose');

const structuredRoadmapStageSchema = new mongoose.Schema({
  stage: { type: String, required: true }, // e.g. "Class 9–10", "Class 11–12", "Undergraduate / Degree", "Skill Building", "First Job", "Long-Term Growth"
  title: { type: String, required: true }, // e.g. "Foundational Math & Computer Basics"
  skills: [{ type: String }],
  subjects: [{ type: String }],
  activities: [{ type: String }], // Suggested activities
  milestones: [{ type: String }] // Key milestones
}, { _id: false });

const careerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  simpleOverview: { type: String }, // Secondary-school student friendly summary
  
  // Scoring requirements (0-100 scale)
  requiredAptitude: {
    Numerical: { type: Number, default: 0 },
    Logical: { type: Number, default: 0 },
    Verbal: { type: Number, default: 0 },
    Spatial: { type: Number, default: 0 },
  },
  
  // List of interests that align with this career
  requiredInterests: [{ type: String }],
  
  // Recommended school subjects
  requiredSubjects: [{ type: String }],
  
  // Key skills needed
  skills: [{ type: String }],
  
  // E.g. "Class 10 -> Class 11-12 -> B.Tech -> Software Engineer"
  educationRoutes: [{ type: String }],
  
  // E.g. "Coding Bootcamp", "BCA + MCA", "Self-Taught"
  alternativeRoutes: [{ type: String }],
  
  // Typical work areas / specializations
  workAreas: [{ type: String }],
  
  // Brief text on market demand and future
  careerGrowth: { type: String },
  
  // Step-by-step career hierarchy stages
  growthStages: [{ type: String }],
  
  // Step by step basic roadmap
  roadmap: [{ type: String }],
  
  // Visually rich structured roadmap stages
  structuredRoadmap: [structuredRoadmapStageSchema],

  // Key challenges / realistic considerations
  challenges: [{ type: String }],
  
  faqs: [{
    question: { type: String },
    answer: { type: String }
  }]
}, { timestamps: true });

const Career = mongoose.model('Career', careerSchema);
module.exports = Career;
