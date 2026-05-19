import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Brain, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);
  const navigate = useNavigate();

  const calculateStrength = (pass) => {
    let s = 0;
    if (pass.length > 6) s++;
    if (/[A-Z]/.test(pass)) s++;
    if (/[0-9]/.test(pass)) s++;
    if (/[^A-Za-z0-9]/.test(pass)) s++;
    setStrength(s);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    calculateStrength(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500'];
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Right Side: Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative overflow-hidden order-2 lg:order-1">
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-primary-600/5 blur-3xl rounded-full" />
          <div className="absolute bottom-20 right-20 w-32 h-32 bg-purple-600/5 blur-3xl rounded-full" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center lg:text-left">
            <h2 className="text-4xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-slate-500">Start your journey with Pathfinder AI today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 px-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 px-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={20} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 px-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={20} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              {/* Strength Meter */}
              <div className="px-1 pt-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Security Score</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${strength === 0 ? 'text-slate-500' : strengthColors[strength-1].replace('bg-', 'text-')}`}>
                    {password ? strengthLabels[strength-1] : 'None'}
                  </span>
                </div>
                <div className="flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= strength ? strengthColors[strength-1] : 'bg-slate-800'}`} />
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-xl shadow-primary-600/20">
              Create Account <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-center text-slate-500">
            Already have an account? <Link to="/login" className="text-primary-500 font-bold hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>

      {/* Left Side: Branding/Feature List */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-slate-900 items-center justify-center p-12 order-1 lg:order-2">
        <div className="absolute top-0 left-0 w-full h-full opacity-10" 
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0ea5e9 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-lg space-y-12">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary-500/20 rounded-3xl flex items-center justify-center text-primary-500">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-4xl font-bold text-white">Join the Future of Career Planning</h2>
          </div>

          <div className="space-y-8">
            {[
              { title: 'AI Career Mentor', desc: 'Personalized advice from our generative AI model.', icon: Brain },
              { title: 'Resume Scoring', desc: 'Get deep insights into how to improve your resume.', icon: CheckCircle2 },
              { title: 'Safe & Secure', desc: 'Enterprise-grade security for your personal data.', icon: ShieldCheck }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary-400 shrink-0">
                  <f.icon size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold">{f.title}</h4>
                  <p className="text-slate-500 text-sm">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
