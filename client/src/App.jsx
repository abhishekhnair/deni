import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Chatbot from './pages/Chatbot';
import Assessment from './pages/Assessment';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import CareerRecommender from './pages/CareerRecommender';
import MockInterview from './pages/MockInterview';
import RoadmapGenerator from './pages/RoadmapGenerator';
import Courses from './pages/Courses';
import Admin from './pages/Admin';
import Leaderboard from './pages/Leaderboard';
import MentorChat from './pages/MentorChat';
import Presentation from './pages/Presentation';

import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';

import { SocketProvider } from './context/SocketContext';

function App() {
  return (
    <SocketProvider>
      <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/chatbot" element={<Layout><Chatbot /></Layout>} />
        <Route path="/assessment" element={<Layout><Assessment /></Layout>} />
        <Route path="/resume" element={<Layout><ResumeAnalyzer /></Layout>} />
        <Route path="/recommendations" element={<Layout><CareerRecommender /></Layout>} />
        <Route path="/mock-interview" element={<Layout><MockInterview /></Layout>} />
        <Route path="/roadmap" element={<Layout><RoadmapGenerator /></Layout>} />
        <Route path="/courses" element={<Layout><Courses /></Layout>} />
        <Route path="/admin" element={<Layout><Admin /></Layout>} />
        <Route path="/leaderboard" element={<Layout><Leaderboard /></Layout>} />
        <Route path="/mentor-chat" element={<Layout><MentorChat /></Layout>} />
        <Route path="/presentation" element={<Layout><Presentation /></Layout>} />
        {/* Placeholder for other routes */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
      </Router>
    </SocketProvider>
  );
}

export default App;
