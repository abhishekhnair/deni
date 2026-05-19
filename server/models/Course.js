const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  platform: { type: String, required: true, enum: ['Coursera', 'Udemy', 'edX', 'YouTube'] },
  category: { type: String, required: true, index: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'] },
  duration: String,
  rating: Number,
  price: String,
  url: { type: String, required: true },
  image: String,
  description: String,
  trending: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);
