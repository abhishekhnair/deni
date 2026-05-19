const mongoose = require('mongoose');

const ResumeAnalysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  fileName: String,
  score: Number,
  keywordScore: Number,
  summary: String,
  extractedSkills: [String],
  missingSkills: [String],
  suggestions: [String],
  atsMatch: String
}, { timestamps: true });

module.exports = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema);
