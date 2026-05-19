import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Target, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  ArrowRight, 
  Star, 
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Zap,
  Globe
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center glass rounded-2xl px-6 py-3 border border-white/20">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
          <Brain className="text-white" size={20} />
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors">Pathfinder AI</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors">
        <a href="#features" className="hover:text-primary-600 dark:hover:text-white transition-colors">Features</a>
        <a href="#stats" className="hover:text-primary-600 dark:hover:text-white transition-colors">Statistics</a>
        <a href="#pricing" className="hover:text-primary-600 dark:hover:text-white transition-colors">Pricing</a>
        <a href="#faq" className="hover:text-primary-600 dark:hover:text-white transition-colors">FAQ</a>
      </div>
      <div className="flex items-center gap-4">
        <NavLink to="/dashboard" className="text-sm font-medium text-slate-600 dark:text-white hover:text-primary-600 transition-colors">Login</NavLink>

        <NavLink to="/dashboard" className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all transform hover:scale-105">
          Get Started
        </NavLink>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
    {/* Animated Background Elements */}
    <div className="absolute top-0 left-0 w-full h-full -z-10 bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-500/10 dark:bg-primary-900/30 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 dark:bg-purple-900/20 blur-[120px] rounded-full animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 dark:opacity-5" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
    </div>


    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles size={14} /> AI-Powered Career Consulting
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6 transition-colors">
          Architect Your Future with <span className="bg-gradient-to-r from-primary-600 to-purple-600 dark:from-primary-400 dark:to-purple-400 bg-clip-text text-transparent italic">Precision AI</span>
        </h1>

        <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
          Navigate the complex landscape of modern careers with our advanced AI mentor. Personalized roadmaps, resume analysis, and real-time guidance tailored to your unique potential.
        </p>
        <div className="flex flex-wrap gap-4">
          <NavLink to="/dashboard" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 flex items-center gap-2 shadow-xl shadow-primary-600/20">
            Get Started Free <ArrowRight size={20} />
          </NavLink>
          <button className="glass border border-white/10 hover:bg-white/5 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-2">
            Talk to AI Mentor
          </button>
        </div>
        <div className="mt-10 flex items-center gap-4">
          <div className="flex -space-x-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                U{i}
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500"><span className="text-white font-bold">10k+</span> students already using Pathfinder AI</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, type: 'spring' }}
        className="relative"
      >
        <div className="relative z-10 glass p-8 rounded-[40px] border border-white/20 shadow-2xl">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-600/20 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-600/20 blur-3xl rounded-full" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Target Role Found</h4>
                  <p className="text-slate-500 text-xs">Senior Frontend Architect</p>
                </div>
              </div>
              <span className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-xs font-bold">Match: 98%</span>
            </div>

            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: '98%' }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-slate-500 text-xs mb-1">Growth Index</p>
                <p className="text-white font-bold text-lg">+245%</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-slate-500 text-xs mb-1">Market Demand</p>
                <p className="text-white font-bold text-lg text-primary-400">Critical</p>
              </div>
            </div>
            
            <div className="p-4 rounded-2xl bg-primary-600/10 border border-primary-600/20">
              <div className="flex items-center gap-2 text-primary-400 font-bold text-sm mb-2">
                <Sparkles size={14} /> AI Prediction
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Based on your current trajectory in <span className="text-white">React & System Design</span>, you are 6 months away from elite seniority.
              </p>
            </div>
          </div>
        </div>

        {/* Floating Particles/Shapes */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-10 -left-10 glass p-4 rounded-2xl border border-white/20 shadow-xl"
        >
          <div className="flex items-center gap-3">
            <TrendingUp className="text-primary-500" />
            <span className="text-white text-xs font-bold">Salary Prediction: $180k+</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    { title: 'AI Career Chatbot', desc: 'Get 24/7 personalized advice from an AI that knows your industry.', icon: MessageSquare, color: 'text-primary-500' },
    { title: 'Resume Optimizer', desc: 'ATS-proof your resume with deep AI analysis and scoring.', icon: FileText, color: 'text-emerald-500' },
    { title: 'Smart Roadmaps', desc: 'Step-by-step learning paths generated based on your goals.', icon: Map, color: 'text-purple-500' },
    { title: 'Mock Interviews', desc: 'Real-time practice sessions with AI to ace your technical rounds.', icon: Brain, color: 'text-orange-500' },
    { title: 'Skill Assessment', desc: 'Quantify your technical expertise with interactive evaluations.', icon: Target, color: 'text-pink-500' },
    { title: 'Market Insights', desc: 'Live data on salary trends and high-demand skills.', icon: TrendingUp, color: 'text-amber-500' },
  ];

  return (
    <section id="features" className="py-24 relative bg-slate-100/50 dark:bg-slate-950/50 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">Elite Features for Elite Students</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto transition-colors">Everything you need to go from graduation to high-impact career.</p>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="card bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 p-8 rounded-3xl group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${f.color}`}>
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 transition-colors">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-500 text-sm leading-relaxed transition-colors">{f.desc}</p>
            </motion.div>

          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => (
  <section id="stats" className="py-24 bg-primary-600/5 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Successful Placements', val: '94%' },
          { label: 'Avg Salary Increase', val: '+45%' },
          { label: 'Active Mentors', val: '500+' },
          { label: 'AI Decisions Daily', val: '1M+' },
        ].map((s, i) => (
          <div key={i} className="text-center">
            <h4 className="text-5xl font-extrabold text-white mb-2">{s.val}</h4>
            <p className="text-slate-500 font-medium">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="py-24 bg-slate-950">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Transparent Pricing</h2>
        <p className="text-slate-400">Scale your career at your own pace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Starter', price: '$0', features: ['AI Chatbot (Limited)', 'Basic Skill Assessment', 'Resume Scoring'], cta: 'Start Free' },
          { name: 'Professional', price: '$29', features: ['Unlimited AI Chatbot', 'Deep Resume Analysis', 'Interactive Roadmaps', 'Mock Interviews'], popular: true, cta: 'Go Pro' },
          { name: 'Elite', price: '$99', features: ['Everything in Pro', 'Human Mentor Access', 'Job Referral Program', 'Priority Support'], cta: 'Join Elite' },
        ].map((plan, i) => (
          <div key={i} className={`card p-8 rounded-[32px] flex flex-col ${plan.popular ? 'bg-primary-600/10 border-primary-500/50 relative shadow-2xl shadow-primary-500/10' : 'bg-slate-900/40 border-white/5'}`}>
            {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">Most Popular</span>}
            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-extrabold text-white">{plan.price}</span>
              <span className="text-slate-500">/month</span>
            </div>
            <ul className="space-y-4 mb-10 flex-1">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-slate-400 text-sm">
                  <CheckCircle2 size={18} className="text-primary-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-white/10 text-white hover:bg-white/20'}`}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CareerPredictionDemo = () => {
  const [skill, setSkill] = useState('');
  const [prediction, setPrediction] = useState(null);

  const predict = () => {
    if (!skill) return;
    setPrediction({
      role: skill.includes('React') ? 'Senior Frontend Engineer' : 'Full Stack Developer',
      salary: '$140k - $190k',
      time: '12 Months'
    });
  };

  return (
    <section className="py-24 bg-primary-600/10 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-8">Try the Career Predictor</h2>
        <div className="glass p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row gap-4 items-center">
          <input 
            type="text" 
            placeholder="Enter your top skill (e.g. React, Python)" 
            className="flex-1 bg-slate-900/50 border-none rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-primary-500 outline-none w-full"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />
          <button 
            onClick={predict}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-bold transition-all w-full md:w-auto shrink-0"
          >
            Predict Future
          </button>
        </div>
        {prediction && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="card p-6 bg-slate-900/60">
              <p className="text-slate-500 text-xs mb-1">Optimal Role</p>
              <p className="text-white font-bold">{prediction.role}</p>
            </div>
            <div className="card p-6 bg-slate-900/60">
              <p className="text-slate-500 text-xs mb-1">Est. Salary</p>
              <p className="text-white font-bold">{prediction.salary}</p>
            </div>
            <div className="card p-6 bg-slate-900/60">
              <p className="text-slate-500 text-xs mb-1">Time to Goal</p>
              <p className="text-white font-bold">{prediction.time}</p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 bg-slate-950 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Brain className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-white">Pathfinder AI</span>
        </div>
        <p className="text-slate-500 max-w-sm mb-6">
          Revolutionizing career consulting with generative AI. Built for students who aim for the top.
        </p>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"><Globe size={18} /></div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"><Target size={18} /></div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"><TrendingUp size={18} /></div>
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Platform</h4>
        <ul className="space-y-4 text-slate-500 text-sm">
          <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Roadmaps</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Mock Interviews</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Support</h4>
        <ul className="space-y-4 text-slate-500 text-sm">
          <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-slate-600 text-xs">
      © 2026 Pathfinder AI. All rights reserved.
    </div>
  </footer>
);

const LandingPage = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen font-sans selection:bg-primary-500 selection:text-white transition-colors">
      <Navbar />
      <Hero />
      <Features />
      <CareerPredictionDemo />
      <Stats />
      <Pricing />
      <Footer />
    </div>
  );
};


// Internal icons helper for Features
const FileText = ({ size, className }) => <Users size={size} className={className} />;
const Map = ({ size, className }) => <Target size={size} className={className} />;

export default LandingPage;
