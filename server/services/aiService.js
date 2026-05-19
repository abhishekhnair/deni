const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require('dotenv');
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateCareerAdvice = async (prompt) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

const analyzeResume = async (text) => {
  const prompt = `Perform a deep ATS (Applicant Tracking System) analysis on the following resume text:
    1. Overall Score out of 100.
    2. Extracted Skills (list).
    3. Missing High-Demand Skills for the identified field (list).
    4. Keyword Optimization Score.
    5. Improvement Suggestions (list).
    6. A 2-sentence AI-generated professional summary for the profile.
    7. Formatting & Readability feedback.

    Resume Text: ${text}
    
    Format the response as a valid JSON object.`;
  
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

const generateRoadmap = async (goal, skills) => {
  const prompt = `Create a step-by-step learning roadmap for a student who wants to become a ${goal}. 
    Current skills: ${skills.join(', ')}.
    Provide 5-7 clear steps with resources and estimated time.
    Format as JSON array of objects with 'step', 'description', 'resources', 'time'.`;
  
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

const getDetailedRecommendation = async (data) => {
  const prompt = `Based on the following student profile, provide 3 top career recommendations:
    Profile:
    - Interests: ${data.interests.join(', ')}
    - Skills: ${data.skills.join(', ')}
    - Academic Scores: ${JSON.stringify(data.scores)}
    - Personality: ${data.personality}
    - Preferred Industries: ${data.industries.join(', ')}

    For each recommendation, provide:
    1. Career Title
    2. Match Score (out of 100)
    3. Salary Range (USD)
    4. Future Demand (Low/Medium/High)
    5. Required Skills (list)
    6. Recommended Certifications (list)
    7. A 3-step mini roadmap.

    Format the entire response as a valid JSON object.`;

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

const evaluateInterview = async (transcript, role) => {
  const prompt = `Evaluate the following interview transcript for a ${role} position.
    Transcript: ${transcript}

    Provide:
    1. Overall Score (out of 100).
    2. Communication Score (out of 100).
    3. Technical Correctness (out of 100).
    4. Confidence Analysis (Low/Medium/High).
    5. Key Strengths (list).
    6. Areas for Improvement (list).
    7. A summary of behavioral traits.

    Format the response as a valid JSON object.`;

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

const analyzeSentiment = async (text) => {
  const prompt = `Analyze the sentiment and emotional state of the following text:
    "${text}"
    Provide:
    1. Sentiment (Positive/Neutral/Negative)
    2. Emotional State (e.g., Excited, Confused, Frustrated)
    3. Confidence Score
    Format as JSON.`;

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

const translateText = async (text, targetLang) => {
  const prompt = `Translate the following text to ${targetLang}: "${text}". Return only the translated text.`;
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

module.exports = {
  generateCareerAdvice,
  analyzeResume,
  generateRoadmap,
  getDetailedRecommendation,
  evaluateInterview,
  analyzeSentiment,
  translateText
};
