import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Layout, 
  Cpu, 
  Database, 
  Users, 
  Zap, 
  Shield, 
  Presentation as PresIcon,
  Code2,
  Globe,
  Award,
  BarChart3,
  Target
} from 'lucide-react';

import { motion, AnimatePresence } from 'framer-motion';

const Slide = ({ title, children, slideNumber, totalSlides }) => (
  <motion.div 
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -100 }}
    className="h-full flex flex-col"
  >
    <div className="flex justify-between items-center mb-12">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-600/20">
          <PresIcon size={24} />
        </div>
        <h2 className="text-3xl font-black italic tracking-tighter text-white">{title}</h2>
      </div>
      <div className="text-slate-500 font-bold text-sm tracking-widest uppercase">
        Slide {slideNumber} / {totalSlides}
      </div>
    </div>
    <div className="flex-1">
      {children}
    </div>
  </motion.div>
);

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 10;

  const Brain = ({ size }) => <Cpu size={size} />;
  const Map = ({ size }) => <Globe size={size} />;

  const nextSlide = () => currentSlide < totalSlides && setCurrentSlide(currentSlide + 1);
  const prevSlide = () => currentSlide > 1 && setCurrentSlide(currentSlide - 1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);


  const slides = [
    {
      title: "Project Overview",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full">
          <div className="space-y-8">
            <h1 className="text-6xl font-black text-white leading-tight">
              Pathfinder <span className="text-primary-500">AI</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              An Elite AI-Powered Career Guidance & Consulting Platform designed to bridge the gap between academic potential and industry excellence.
            </p>
            <div className="flex gap-4">
              <div className="px-6 py-3 glass border border-white/10 rounded-2xl text-primary-400 font-bold">MERN Stack</div>
              <div className="px-6 py-3 glass border border-white/10 rounded-2xl text-purple-400 font-bold">Google Gemini AI</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary-600/20 blur-[100px] rounded-full animate-pulse" />
            <div className="glass p-8 rounded-[40px] border border-white/10 relative z-10 text-center">
              <PresIcon size={120} className="mx-auto text-primary-500 mb-6" />
              <p className="text-slate-500 font-bold uppercase tracking-widest">Final Year Project 2026</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "The Problem Statement",
      content: (
        <div className="space-y-12">
          <p className="text-2xl text-slate-400 max-w-3xl">Traditional career counseling is often generic, delayed, and inaccessible to the majority of students.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Information Overload", desc: "Students are overwhelmed by fragmented data on careers and courses." },
              { title: "Lack of Personalization", desc: "Generic advice fails to account for individual skill gaps and personality traits." },
              { title: "Manual Processes", desc: "Resume analysis and interview prep remain manual, slow, and subjective." }
            ].map((p, i) => (
              <div key={i} className="card bg-red-500/5 border-red-500/20 p-8 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-500 flex items-center justify-center font-bold">0{i+1}</div>
                <h3 className="text-xl font-bold text-white">{p.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Core Objectives",
      content: (
        <div className="grid grid-cols-2 gap-8">
          {[
            { icon: Zap, title: "Real-time Guidance", text: "Provide 24/7 AI-driven career mentorship." },
            { icon: Layout, title: "Precision Analytics", text: "Quantify skills and resume compatibility with ATS." },
            { icon: Globe, title: "Scalable Access", text: "Democratize elite consulting for students everywhere." },
            { icon: Award, title: "Industry Readiness", text: "Automate interview prep and learning roadmaps." }
          ].map((obj, i) => (
            <div key={i} className="card flex items-start gap-6 p-8">
              <div className="w-16 h-16 rounded-2xl bg-primary-600/10 text-primary-500 flex items-center justify-center shrink-0">
                <obj.icon size={32} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">{obj.title}</h3>
                <p className="text-slate-500 leading-relaxed">{obj.text}</p>
              </div>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Technology Stack",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { category: "Frontend", items: ["React.js", "Tailwind CSS", "Framer Motion", "Recharts"] },
            { category: "Backend", items: ["Node.js", "Express.js", "Socket.io", "JWT"] },
            { category: "Database", items: ["MongoDB", "Mongoose", "Indexing", "Aggregation"] },
            { category: "AI & APIs", items: ["Gemini Pro", "Web Speech API", "Speech Synthesis", "OAuth 2.0"] }
          ].map((stack, i) => (
            <div key={i} className="card p-8 space-y-6 bg-white/5 border-white/5">
              <h3 className="text-lg font-black text-primary-500 uppercase tracking-widest">{stack.category}</h3>
              <ul className="space-y-3">
                {stack.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-400 font-bold">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "System Architecture",
      content: (
        <div className="flex items-center justify-center h-full pb-12">
          <div className="glass p-12 rounded-[60px] border border-white/10 w-full max-w-5xl">
            <div className="grid grid-cols-3 gap-12 text-center relative">
              {/* Connector Lines (Simulated) */}
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent -translate-y-1/2 -z-10" />
              
              <div className="space-y-6">
                <div className="w-24 h-24 rounded-3xl bg-primary-600 mx-auto flex items-center justify-center text-white shadow-2xl shadow-primary-600/30"><Layout size={40} /></div>
                <div>
                  <h4 className="font-black text-white">Client Tier</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">React / Vite</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="w-24 h-24 rounded-3xl bg-purple-600 mx-auto flex items-center justify-center text-white shadow-2xl shadow-purple-600/30"><Cpu size={40} /></div>
                <div>
                  <h4 className="font-black text-white">Logic Tier</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Express / Gemini AI</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="w-24 h-24 rounded-3xl bg-slate-800 mx-auto flex items-center justify-center text-white shadow-2xl shadow-slate-900/50"><Database size={40} /></div>
                <div>
                  <h4 className="font-black text-white">Data Tier</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">MongoDB Atlas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Key Features",
      content: (
        <div className="grid grid-cols-3 gap-6">
          {[
            "AI Career Mentor (AETHER-1)",
            "Voice-Activated Guidance",
            "3D Holographic Interaction",
            "ATS Resume Intelligence",
            "Real-time Live Mentorship",
            "Skill Fingerprinting",
            "Gamified Leaderboards",
            "Smart Learning Roadmaps",
            "Admin Mission Control"
          ].map((f, i) => (
            <div key={i} className="card p-6 flex items-center gap-4 hover:border-primary-500/30 transition-all cursor-default">
              <div className="w-8 h-8 rounded-lg bg-primary-600/20 text-primary-500 flex items-center justify-center shrink-0">
                <Zap size={16} />
              </div>
              <span className="text-sm font-bold text-white">{f}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Workflow Visualization",
      content: (
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 -z-10" />
            {[
              { step: 1, label: "Assessment", icon: Brain },
              { step: 2, label: "AI Analysis", icon: Cpu },
              { step: 3, label: "Roadmap", icon: Map },
              { step: 4, label: "Placement", icon: Target }
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-4 bg-slate-950 p-4">
                <div className="w-16 h-16 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center text-primary-500">
                  <s.icon size={28} />
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Step 0{s.step}</p>
                  <p className="text-sm font-bold text-white">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="card bg-primary-600/5 border-primary-500/10 p-8 text-center leading-relaxed text-slate-400">
            The platform orchestrates a multi-stage workflow where user input (skills/interests) is processed via Gemini AI to generate structured action plans, which are then tracked through gamified milestones and real-time mentor feedback.
          </div>
        </div>
      )
    },
    {
      title: "Database Design",
      content: (
        <div className="grid grid-cols-2 gap-8">
          <div className="card p-8 space-y-6">
            <h4 className="text-lg font-black text-white flex items-center gap-2"><Database className="text-primary-500" /> Core Collections</h4>
            <div className="grid grid-cols-2 gap-4">
              {["Users", "ChatHistory", "Roadmaps", "Assessments", "Interviews", "Badges", "Leaderboard", "Logs"].map(c => (
                <div key={c} className="p-3 bg-white/5 rounded-xl border border-white/5 text-xs font-bold text-slate-400">{c}</div>
              ))}
            </div>
          </div>
          <div className="card p-8 bg-purple-600/5 border-purple-500/20 space-y-4">
            <h4 className="text-lg font-black text-white">Entity Relationship</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Implemented a non-relational but highly structured schema. Users are the central node, linked via IDs to their personalized AI roadmaps, assessment scores, and mentorship chat rooms. Indexed fields on Email and UserID ensure sub-100ms query performance.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Future Enhancements",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {[
              { title: "VR Interview Simulation", desc: "Immersive virtual reality environments for high-pressure technical interviews." },
              { title: "Blockchain Certification", desc: "Issuing NFT-based skill badges that are immutable and verifiable." }
            ].map((f, i) => (
              <div key={i} className="card p-6 space-y-2 border-primary-500/20">
                <h4 className="text-lg font-bold text-white">{f.title}</h4>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="space-y-6">
             {[
              { title: "Edge AI Integration", desc: "Running inference locally on devices to ensure 100% data privacy." },
              { title: "Corporate Partnerships", desc: "Direct pipelines for recruiters to headhunt students based on AI-verified scores." }
            ].map((f, i) => (
              <div key={i} className="card p-6 space-y-2 border-purple-500/20">
                <h4 className="text-lg font-bold text-white">{f.title}</h4>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Conclusion",
      content: (
        <div className="flex flex-col items-center justify-center text-center space-y-8 h-full">
          <div className="w-32 h-32 bg-primary-600/20 rounded-[40px] flex items-center justify-center text-primary-500 mb-4 animate-bounce">
            <PresIcon size={60} />
          </div>
          <h2 className="text-5xl font-black text-white italic">Questions & Feedback</h2>
          <p className="text-xl text-slate-400 max-w-2xl">
            Pathfinder AI represents a paradigm shift in how students navigate their professional futures. By combining Generative AI with premium UI design, we've created a platform that is both powerful and emotionally resonant.
          </p>
          <p className="text-sm font-bold text-primary-500 uppercase tracking-[0.5em] pt-12">Thank You</p>
        </div>
      )
    }
  ];


  return (
    <div className="h-full flex flex-col bg-slate-950 rounded-[40px] border border-white/10 overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-primary-900/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-purple-900/10 blur-[150px] rounded-full" />
      </div>

      {/* Main Slide Content */}
      <div className="flex-1 p-16">
        <AnimatePresence mode="wait">
          <Slide 
            key={currentSlide} 
            title={slides[currentSlide - 1].title} 
            slideNumber={currentSlide} 
            totalSlides={totalSlides}
          >
            {slides[currentSlide - 1].content}
          </Slide>
        </AnimatePresence>
      </div>

      {/* Presentation Controls */}
      <div className="p-8 border-t border-white/5 bg-white/5 backdrop-blur-xl flex justify-between items-center">
        <div className="flex items-center gap-6">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 1}
            className="p-4 rounded-2xl glass border border-white/10 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            {[...Array(totalSlides)].map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentSlide === i + 1 ? 'w-8 bg-primary-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]' : 'w-2 bg-slate-800'
                }`} 
              />
            ))}
          </div>
          <button 
            onClick={nextSlide}
            disabled={currentSlide === totalSlides}
            className="p-4 rounded-2xl glass border border-white/10 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Presenter</p>
            <p className="text-sm font-bold text-white">Student ID: 2026-AI-01</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold">
            P
          </div>
        </div>
      </div>
    </div>
  );
};

export default Presentation;
