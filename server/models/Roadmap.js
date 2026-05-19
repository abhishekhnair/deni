const mongoose = require('mongoose');

const RoadmapSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  goal: { type: String, required: true },
  category: { type: String, required: true },
  steps: [{
    week: Number,
    title: String,
    description: String,
    tasks: [String],
    resources: [String],
    status: { type: String, enum: ['Pending', 'In-Progress', 'Completed'], default: 'Pending' }
  }],
  progress: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', RoadmapSchema);
