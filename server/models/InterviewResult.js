const mongoose = require('mongoose');

const InterviewResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  role: { type: String, required: true },
  overallScore: Number,
  communicationScore: Number,
  technicalScore: Number,
  confidence: String,
  strengths: [String],
  weaknesses: [String],
  transcript: String,
  radarData: [{
    subject: String,
    score: Number
  }]
}, { timestamps: true });

module.exports = mongoose.model('InterviewResult', InterviewResultSchema);
