const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  googleId: { type: String },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  otp: {
    code: String,
    expiresAt: Date
  },
  profile: {
    education: String,
    skills: [String],
    interests: [String],
    careerGoals: [String],
    bio: String
  },
  careerData: {
    lastAssessment: {
      date: Date,
      scores: Object,
      recommendations: [String]
    },
    savedRoadmaps: [{
      title: String,
      steps: [Object],
      createdAt: { type: Date, default: Date.now }
    }],
    mockInterviews: [{
      role: String,
      score: Number,
      feedback: String,
      date: { type: Date, default: Date.now }
    }]
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
