const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const multer = require('multer');
const pdf = require('pdf-parse');
const fs = require('fs');

const upload = multer({ dest: 'uploads/' });

// AI Chatbot
router.post('/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    const prompt = `You are a professional career counselor. History: ${JSON.stringify(history)}. User: ${message}`;
    const response = await aiService.generateCareerAdvice(prompt);
    res.json({ response });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Resume Analyzer
router.post('/analyze-resume', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    
    let text = '';
    if (req.file.mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(req.file.path);
      const data = await pdf(dataBuffer);
      text = data.text;
    } else {
      text = fs.readFileSync(req.file.path, 'utf8');
    }

    const analysis = await aiService.analyzeResume(text);
    // Cleanup
    fs.unlinkSync(req.file.path);
    
    res.json({ analysis: JSON.parse(analysis) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Roadmap Generator
router.post('/generate-roadmap', async (req, res) => {
  try {
    const { goal, skills } = req.body;
    const roadmap = await aiService.generateRoadmap(goal, skills);
    res.json({ roadmap: JSON.parse(roadmap) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/recommend-careers', async (req, res) => {
  try {
    const recommendation = await aiService.getDetailedRecommendation(req.body);
    res.json({ recommendations: JSON.parse(recommendation) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/evaluate-interview', async (req, res) => {
  try {
    const { transcript, role } = req.body;
    const evaluation = await aiService.evaluateInterview(transcript, role);
    res.json({ evaluation: JSON.parse(evaluation) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
