import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Sparkles, 
  Brain, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  TrendingUp, 
  DollarSign, 
  Award,
  Zap,
  Briefcase
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const CareerRecommender = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [formData, setFormData] = useState({
    interests: [],
    skills: [],
    scores: { math: 85, science: 80, english: 90 },
    personality: 'Analytic & Creative',
    industries: []
  });

  const handleToggle = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value) 
        ? prev[field].filter(i => i !== value)
        : [...prev[field], value]
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    // Simulation of API call
    setTimeout(() => {
      setResults({
        matches: [
          { 
            title: "AI Research Engineer", 
            score: 96, 
            salary: "$150k - $220k", 
            demand: "High",
            skills: ["Deep Learning", "Python", "Mathematics"],
            certs: ["Google Machine Learning Professional", "AWS AI Specialist"],
            roadmap: ["Master Calculus & Linear Algebra", "Learn PyTorch/TensorFlow", "Build Neural Network Projects"]
          },
          { 
            title: "Full Stack Architect", 
            score: 89, 
            salary: "$130k - $190k", 
            demand: "High",
            skills: ["React", "Node.js", "System Design"],
            certs: ["AWS Solutions Architect", "Meta Full Stack Professional"],
            roadmap: ["Advanced Backend Patterns", "Microservices Architecture", "Performance Optimization"]
          },
          { 
            title: "Data Strategy Consultant", 
            score: 82, 
            salary: "$110k - $160k", 
            demand: "Medium",
            skills: ["SQL", "Business Intelligence", "Cloud Data"],
            certs: ["Microsoft Power BI Data Analyst", "Snowflake Certified"],
            roadmap: ["Master Data Visualization", "Cloud Data Warehousing", "Strategic Consulting Frameworks"]
          }
        ]
      });
      setLoading(false);
      setStep('results');
    }, 2000);
  };

  const options = {
    interests: ["Coding", "Design", "Problem Solving", "Management", "Writing", "Teaching", "Finance", "Healthcare"],
    industries: ["FinTech", "HealthTech", "EdTech", "AI/ML", "E-commerce", "SaaS", "Cybersecurity"]
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-xs font-bold uppercase tracking-wider mb-4">
          <Zap size={14} /> AI Recommendation Engine
        </div>
        <h1 className="text-4xl font-black mb-2 text-slate-900 dark:text-white transition-colors">Discover Your Future</h1>
        <p className="text-slate-600 dark:text-slate-400 transition-colors">Our neural network analyzes your profile to find high-impact career matches.</p>

      </header>

      {step !== 'results' ? (
        <div className="card max-w-2xl mx-auto space-y-8">
          {/* Steps Indicator */}
          <div className="flex justify-between items-center px-2">
            {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    step === i ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' : 
                    step > i ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-500'
                  }`}>
                    {step > i ? <CheckCircle2 size={20} /> : i}
                  </div>
                  {i < 3 && <div className={`w-20 h-1 mx-2 rounded-full transition-colors ${step > i ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`} />}
                </div>

            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Brain className="text-primary-500" /> What drives you?
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {options.interests.map(item => (
                    <button
                      key={item}
                      onClick={() => handleToggle('interests', item)}
                      className={`p-4 rounded-2xl border-2 transition-all text-sm font-bold text-left ${
                        formData.interests.includes(item) 
                          ? 'border-primary-500 bg-primary-500/5 text-primary-500 shadow-xl shadow-primary-500/10' 
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:border-primary-500/30 dark:hover:border-slate-700 transition-colors'
                      }`}
                    >

                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Briefcase className="text-primary-500" /> Preferred Industries
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {options.industries.map(item => (
                    <button
                      key={item}
                      onClick={() => handleToggle('industries', item)}
                      className={`p-4 rounded-2xl border-2 transition-all text-sm font-bold text-left ${
                        formData.industries.includes(item) 
                          ? 'border-primary-500 bg-primary-500/5 text-primary-500 shadow-xl shadow-primary-500/10' 
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:border-primary-500/30 dark:hover:border-slate-700 transition-colors'
                      }`}
                    >

                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 text-center py-8"
              >
                <div className="w-20 h-20 bg-primary-500/10 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors">
                  <Sparkles size={40} className="animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors">Ready to analyze?</h3>
                <p className="text-slate-600 dark:text-slate-500 transition-colors">We'll process your profile through our career matching algorithm.</p>

              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between pt-6 border-t border-slate-800">
            <button 
              disabled={step === 1}
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 text-slate-500 font-bold hover:text-slate-900 dark:hover:text-white disabled:opacity-0 transition-all flex items-center gap-2 transition-colors"
            >
              <ChevronLeft size={20} /> Back
            </button>

            <button 
              onClick={() => step < 3 ? setStep(step + 1) : handleGenerate()}
              disabled={loading}
              className="btn-primary flex items-center gap-2"
            >
              {loading ? 'Analyzing...' : step === 3 ? 'Generate Prediction' : 'Continue'} <ChevronRight size={20} />
            </button>
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Results Summary Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 card">
              <h3 className="text-xl font-bold mb-8">Match Probability Analysis</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={results.matches} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis dataKey="title" type="category" width={150} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                    <Bar dataKey="score" radius={[0, 8, 8, 0]}>
                      {results.matches.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#0ea5e9' : index === 1 ? '#8b5cf6' : '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card bg-primary-600/10 border-primary-500/20 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-primary-500/20 text-primary-500 rounded-full flex items-center justify-center mb-6 transition-colors">
                <Target size={40} />
              </div>
              <h3 className="text-xl font-black mb-2 text-slate-900 dark:text-white transition-colors">Optimal Path</h3>
              <p className="text-3xl font-black text-slate-900 dark:text-white mb-4 transition-colors">{results.matches[0].title}</p>

              <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full text-sm font-bold uppercase tracking-widest">
                96% Synergy
              </div>
            </div>
          </div>

          {/* Detailed Match Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {results.matches.map((match, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="card border border-white/5 hover:border-primary-500/30 transition-all flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-xl font-black text-white max-w-[70%]">{match.title}</h4>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Demand</p>
                    <p className={`text-xs font-black ${match.demand === 'High' ? 'text-emerald-500' : 'text-amber-500'}`}>{match.demand}</p>
                  </div>
                </div>

                <div className="space-y-6 flex-1">
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <DollarSign size={10} /> Market Salary
                    </p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white transition-colors">{match.salary}</p>
                  </div>


                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Award size={10} /> Recommended Certs
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {match.certs.map((c, j) => (
                        <span key={j} className="text-[10px] px-2 py-1 bg-white/5 rounded-lg text-slate-300 font-medium">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800">
                    <p className="text-[10px] font-bold text-primary-500 uppercase tracking-widest mb-4">Action Plan</p>
                    <div className="space-y-4">
                      {match.roadmap.map((step, j) => (
                        <div key={j} className="flex gap-3 items-start">
                          <span className="w-5 h-5 rounded-full bg-slate-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {j+1}
                          </span>
                          <p className="text-xs text-slate-400 font-medium leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="w-full mt-8 py-3 bg-white/5 hover:bg-primary-600 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 group">
                  View Full Roadmap <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => { setStep(1); setResults(null); }}
              className="text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold flex items-center gap-2 transition-colors"
            >
              <Zap size={18} /> Run Another Analysis
            </button>
          </div>

        </motion.div>
      )}
    </div>
  );
};

export default CareerRecommender;
