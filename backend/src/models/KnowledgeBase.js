const mongoose = require('mongoose');

const knowledgeBaseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  careerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Career',
    default: null,
  },
  content: {
    type: String,
    required: true,
  },
  tags: [{
    type: String,
  }],
  status: {
    type: String,
    enum: ['active', 'draft'],
    default: 'active',
  }
}, { timestamps: true });

knowledgeBaseSchema.index({ title: 'text', content: 'text', tags: 'text' });

const KnowledgeBase = mongoose.model('KnowledgeBase', knowledgeBaseSchema);
module.exports = KnowledgeBase;
