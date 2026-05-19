const mongoose = require('mongoose');

const SkillAssessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  scores: {
    technical: { type: Number, default: 0 },
    soft: { type: Number, default: 0 },
    analytical: { type: Number, default: 0 }
  },
  detailedBreakdown: [{
    category: String,
    score: Number,
    feedback: String
  }],
  status: {
    type: String,
    enum: ['In-Progress', 'Completed'],
    default: 'In-Progress'
  }
}, { timestamps: true });

module.exports = mongoose.model('SkillAssessment', SkillAssessmentSchema);
