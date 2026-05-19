import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ChevronRight, 
  Brain, 
  Lightbulb, 
  Target,
  Zap,
  Sparkles,
  BarChart3,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Assessment = () => {
  const [step, setStep] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState([]);

  const questions = [
    { 
      id: 1, 
      text: "Which programming languages are you most comfortable with?", 
      type: "multi", 
      options: ["JavaScript", "Python", "Java", "C++", "Ruby", "TypeScript", "Go", "Swift"] 
    },
    { 
      id: 2, 
      text: "What kind of work environment do you prefer?", 
      type: "single", 
      options: ["Fast-paced Startup", "Established Corporate", "Freelance/Nomad", "Academic Research"] 
    },
    { 
      id: 3, 
      text: "Which technical area interests you the most?", 
      type: "single", 
      options: ["Web Development", "Data Science & AI", "Cybersecurity", "Cloud Architecture", "Product Design"] 
    },
    { 
      id: 4, 
      text: "How do you approach complex problems?", 
      type: "single", 
      options: ["Break them down into small tasks", "Visualize the whole system first", "Research existing solutions", "Experiment and iterate quickly"] 
    },
  ];

  const handleToggle = (option) => {
    if (questions[step - 1].type === 'single') {
      setSelectedOptions([option]);
    } else {
      setSelectedOptions(prev => 
        prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
      );
    }
  };

  const handleNext = () => {
    if (step < questions.length) {
      setStep(step + 1);
      setSelectedOptions([]);
    } else {
      setStep('result');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Skill <span className="text-primary-500">Fingerprinting</span></h1>
          <p className="text-slate-500 font-medium">Identify your strengths with our neural assessment engine.</p>
        </div>
        <div className="px-4 py-2 bg-primary-600/10 border border-primary-500/20 rounded-xl text-xs font-bold text-primary-500 uppercase tracking-widest flex items-center gap-2">
          <Zap size={14} /> AI Processing Active
        </div>
      </header>

      <AnimatePresence mode="wait">
        {step !== 'result' ? (
          <motion.div 
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="card space-y-8"
          >
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Progress</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white transition-colors">Question {step} of {questions.length}</p>
              </div>
              <span className="text-xs font-black text-primary-500">{Math.round((step / questions.length) * 100)}%</span>

            </div>
            
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary-600 shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${(step / questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-black leading-tight">{questions[step - 1].text}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[step - 1].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleToggle(option)}
                    className={`flex items-center gap-4 p-5 rounded-3xl border-2 transition-all text-left group ${
                      selectedOptions.includes(option) 
                        ? 'border-primary-500 bg-primary-500/5 text-primary-500 shadow-xl shadow-primary-500/10' 
                        : 'border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:border-primary-500/30 dark:hover:border-white/20 hover:bg-white/10 transition-colors'
                    }`}
                  >

                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      selectedOptions.includes(option) ? 'border-primary-500' : 'border-slate-700'
                    }`}>
                      {selectedOptions.includes(option) && <div className="w-2.5 h-2.5 rounded-full bg-primary-500" />}
                    </div>
                    <span className="font-bold text-sm">{option}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-white/5">
              <button
                onClick={handleNext}
                disabled={selectedOptions.length === 0}
                className="btn-primary"
              >
                {step === questions.length ? 'Finalize Analysis' : 'Next Step'} <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="card text-center py-16 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary-600/10 blur-[120px] rounded-full -z-10" />
              <div className="w-24 h-24 bg-emerald-500/10 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-emerald-500/10 transition-colors">
                <CheckCircle2 size={48} />
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl font-black italic tracking-tighter text-slate-900 dark:text-white transition-colors">Analysis <span className="text-primary-500">Complete</span></h2>
                <p className="text-slate-600 dark:text-slate-500 font-medium max-w-md mx-auto transition-colors">Our AI has calculated your professional trajectory based on your unique profile.</p>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card space-y-6 group hover:border-primary-500/30 transition-all">
                <div className="w-12 h-12 bg-primary-500/10 text-primary-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Brain size={24} />
                </div>
                <div>
                  <h3 className="font-black mb-2 uppercase tracking-widest text-[10px] text-slate-500 transition-colors">Primary Strength</h3>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight transition-colors">Systemic Architecture & Logic Flow</p>
                </div>

              </div>
              
              <div className="card space-y-6 group hover:border-purple-500/30 transition-all">
                <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="font-black mb-2 uppercase tracking-widest text-[10px] text-slate-500 transition-colors">Optimal Path</h3>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight transition-colors">Cloud-Native Product Engineer</p>
                </div>

              </div>

              <div className="card space-y-6 group hover:border-amber-500/30 transition-all">
                <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Lightbulb size={24} />
                </div>
                <div>
                  <h3 className="font-black mb-2 uppercase tracking-widest text-[10px] text-slate-500 transition-colors">Next Frontier</h3>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight transition-colors">Distributed Systems Mastery</p>
                </div>

              </div>
            </div>

            <div className="card grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-primary-600/10 border-primary-500/20">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-500/20 text-primary-400 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  <Sparkles size={12} /> Personalized Advice
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white transition-colors">Strategic Guidance</h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed transition-colors">
                  Based on your interest in <span className="text-primary-600 dark:text-white font-bold">JavaScript & AI</span>, you should pivot towards Full Stack Engineering with a focus on LLM integrations. Your research-oriented mindset is a major asset in this rapidly evolving field.
                </p>

                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 size={16} className="text-emerald-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white transition-colors">94% Fit Score</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={16} className="text-purple-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white transition-colors">High Salary Potential</span>
                  </div>

                </div>
              </div>
              <div className="space-y-4">
                <button className="btn-primary w-full py-4 text-sm tracking-widest uppercase shadow-xl shadow-primary-600/20">
                  View Detailed Roadmap
                </button>
                <button className="w-full py-4 glass border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-white rounded-2xl text-sm font-bold transition-all uppercase tracking-widest transition-colors">
                  Download Report
                </button>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Assessment;
