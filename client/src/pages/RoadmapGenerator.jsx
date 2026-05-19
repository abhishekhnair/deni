import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Map, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  Target, 
  Zap, 
  ArrowRight,
  Layers,
  Search,
  Calendar,
  Lock
} from 'lucide-react';

const RoadmapGenerator = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState(null);

  const categories = [
    { id: 'web', title: 'Web Development', icon: Layers, color: 'primary' },
    { id: 'ai', title: 'AI/ML Engineering', icon: Brain, color: 'purple' },
    { id: 'cyber', title: 'Cybersecurity', icon: ShieldCheck, color: 'emerald' },
    { id: 'data', title: 'Data Science', icon: BarChart, color: 'orange' },
    { id: 'cloud', title: 'Cloud Computing', icon: Cloud, color: 'blue' },
    { id: 'design', title: 'UI/UX Design', icon: Palette, color: 'pink' }
  ];

  const handleGenerate = (cat) => {
    setSelectedCategory(cat);
    setLoading(true);
    // Simulate AI Generation
    setTimeout(() => {
      setRoadmap([
        { 
          week: 1, 
          title: "Foundations & Environment", 
          desc: "Set up your development environment and master the core fundamentals.", 
          tasks: ["Git & Version Control", "Basic Architecture", "Language Core Concepts"],
          status: 'completed',
          resources: ["Official Docs", "MDN Web Docs"]
        },
        { 
          week: 2, 
          title: "Intermediate Mastery", 
          desc: "Deep dive into state management, asynchronous patterns, and complex logic.", 
          tasks: ["Advanced State Handling", "API Integration", "Error Boundaries"],
          status: 'current',
          resources: ["Advanced React Course", "Frontend Masters"]
        },
        { 
          week: 3, 
          title: "System Design & Scale", 
          desc: "Understand how to build for millions of users with scalable patterns.", 
          tasks: ["Microservices Intro", "Caching Strategies", "Load Balancing"],
          status: 'pending',
          resources: ["System Design Primer", "ByteByteGo"]
        },
        { 
          week: 4, 
          title: "Security & Performance", 
          desc: "Audit your application for vulnerabilities and optimize every millisecond.", 
          tasks: ["OWASP Top 10", "Web Vitals Optimization", "Security Headers"],
          status: 'pending',
          resources: ["Google Developers", "Security Checklist"]
        }
      ]);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-xs font-bold uppercase tracking-wider">
          <Map size={14} /> AI Roadmap Generator
        </div>
        <h1 className="text-5xl font-black tracking-tight text-white">Your Path to <span className="text-primary-500">Mastery</span></h1>
        <p className="text-slate-500 max-w-2xl mx-auto">Select a domain and our AI will architect a personalized learning journey with weekly milestones and resource tracking.</p>
      </header>

      {!roadmap && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => handleGenerate(cat)}
              className="card bg-slate-900/40 border border-white/5 p-8 rounded-[32px] cursor-pointer group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${cat.color}-500/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-${cat.color}-500/10 transition-colors`} />
              <div className={`w-14 h-14 rounded-2xl bg-${cat.color}-500/10 text-${cat.color}-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <cat.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{cat.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">Master {cat.title} from beginner to elite level with our AI-curated curriculum.</p>
              <div className="flex items-center gap-2 text-xs font-bold text-primary-500 uppercase tracking-widest">
                Start Roadmap <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-primary-500/20 rounded-full animate-spin border-t-primary-500" />
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-500" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-white">Architecting your roadmap...</h3>
            <p className="text-slate-500">Our AI is analyzing skill dependencies and market trends.</p>
          </div>
        </div>
      )}

      {roadmap && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12"
        >
          {/* Timeline View */}
          <div className="lg:col-span-2 space-y-12 relative">
            <div className="absolute left-[27px] top-4 bottom-4 w-1 bg-slate-800 rounded-full" />
            
            {roadmap.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex gap-12"
              >
                {/* Node */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center z-10 shrink-0 shadow-xl ${
                  step.status === 'completed' ? 'bg-emerald-500 text-white' : 
                  step.status === 'current' ? 'bg-primary-600 text-white shadow-primary-500/20' : 'bg-slate-800 text-slate-500'
                }`}>
                  {step.status === 'completed' ? <CheckCircle2 size={24} /> : <span className="font-black">W{step.week}</span>}
                </div>

                {/* Content Card */}
                <div className={`flex-1 card border-white/5 relative overflow-hidden ${step.status === 'current' ? 'border-primary-500/30 ring-1 ring-primary-500/10' : ''}`}>
                  {step.status === 'current' && <div className="absolute top-0 right-0 px-4 py-1 bg-primary-600 text-[10px] font-black text-white uppercase tracking-widest rounded-bl-xl">In Progress</div>}
                  
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">{step.desc}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Zap size={10} className="text-primary-500" /> Key Milestones
                      </h4>
                      <ul className="space-y-2">
                        {step.tasks.map((task, j) => (
                          <li key={j} className="text-xs text-slate-300 flex items-center gap-2 font-medium">
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <BookOpen size={10} className="text-purple-500" /> Recommended Resources
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {step.resources.map((res, j) => (
                          <span key={j} className="text-[10px] px-2 py-1 bg-white/5 border border-white/5 rounded-lg text-slate-400 font-bold hover:text-white hover:bg-white/10 transition-all cursor-pointer">
                            {res}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar Stats & Planner */}
          <div className="space-y-8">
            <div className="card bg-gradient-to-br from-primary-600/20 to-purple-600/20 border-primary-500/20">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Target size={20} className="text-primary-400" /> Path Overview
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
                    <span>Overall Progress</span>
                    <span>25%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-600" style={{ width: '25%' }} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Time to Goal</p>
                    <p className="text-sm font-bold text-white">12 Weeks</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Difficulty</p>
                    <p className="text-sm font-bold text-orange-500">Expert</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card space-y-6">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Calendar size={20} className="text-primary-500" /> AI Study Planner
              </h3>
              <div className="space-y-4">
                {[
                  { day: 'Mon - Wed', topic: 'Core Concepts Mastery', hours: '4h/day' },
                  { day: 'Thu - Fri', topic: 'Hands-on Lab & Projects', hours: '6h/day' },
                  { day: 'Sat - Sun', topic: 'Review & Assessment', hours: '2h/day' },
                ].map((plan, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 group hover:bg-white/5 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-black text-primary-500 uppercase tracking-widest">{plan.day}</span>
                      <span className="text-[10px] font-bold text-slate-500">{plan.hours}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-300">{plan.topic}</p>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => { setRoadmap(null); setSelectedCategory(null); }}
              className="w-full py-4 glass border border-white/10 hover:bg-white/5 text-slate-400 font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <RefreshCcw size={18} /> Switch Category
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Helper Icons
const Brain = ({ size, className }) => <Map size={size} className={className} />;
const ShieldCheck = ({ size, className }) => <CheckCircle2 size={size} className={className} />;
const BarChart = ({ size, className }) => <Zap size={size} className={className} />;
const Cloud = ({ size, className }) => <BookOpen size={size} className={className} />;
const Palette = ({ size, className }) => <Sparkles size={size} className={className} />;
const RefreshCcw = ({ size, className }) => <Map size={size} className={className} />;

export default RoadmapGenerator;
