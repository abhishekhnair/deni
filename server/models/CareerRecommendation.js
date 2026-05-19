const mongoose = require('mongoose');

const CareerRecommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  matches: [{
    title: { type: String, required: true },
    score: { type: Number, required: true },
    salaryRange: { type: String },
    futureDemand: { type: String, enum: ['Low', 'Medium', 'High'] },
    requiredSkills: [String],
    certifications: [String],
    roadmap: [String]
  }],
  inputProfile: {
    interests: [String],
    skills: [String],
    personality: String,
    industries: [String]
  }
}, { timestamps: true });

module.exports = mongoose.model('CareerRecommendation', CareerRecommendationSchema);
