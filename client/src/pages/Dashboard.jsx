import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { 
  TrendingUp, 
  Award, 
  Clock, 
  BookOpen, 
  Target, 
  Calendar, 
  ChevronRight, 
  Sparkles, 
  FileText, 
  Mic2,
  CheckCircle2,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { DashboardSkeleton } from '../components/Skeleton';

const skillData = [
  { subject: 'Frontend', A: 120, fullMark: 150 },
  { subject: 'Backend', A: 98, fullMark: 150 },
  { subject: 'System Design', A: 86, fullMark: 150 },
  { subject: 'Soft Skills', A: 99, fullMark: 150 },
  { subject: 'Algorithms', A: 85, fullMark: 150 },
  { subject: 'Database', A: 65, fullMark: 150 },
];

const weeklyData = [
  { name: 'Mon', hours: 4, score: 70 },
  { name: 'Tue', hours: 3, score: 65 },
  { name: 'Wed', hours: 6, score: 85 },
  { name: 'Thu', hours: 5, score: 80 },
  { name: 'Fri', hours: 8, score: 95 },
  { name: 'Sat', hours: 4, score: 75 },
  { name: 'Sun', hours: 2, score: 60 },
];

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b'];

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="card group overflow-hidden relative"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}-500/5 blur-3xl rounded-full -mr-10 -mt-10 group-hover:bg-${color}-500/10 transition-colors`} />
    <div className="flex items-center gap-4 relative z-10">
      <div className={`p-4 rounded-2xl bg-${color}-500/10 text-${color}-500 shadow-sm shadow-${color}-500/10`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">{title}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-black">{value}</h3>
          {trend && <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-0.5"><ArrowUpRight size={10} /> {trend}</span>}
        </div>
      </div>
    </div>
  </motion.div>
);

const RecommendedCareer = ({ title, match, salary }) => (
  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-500 group-hover:scale-110 transition-transform">
        <Target size={20} />
      </div>
      <div>
        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{title}</h4>
        <p className="text-xs text-slate-500">{salary}</p>
      </div>

    </div>
    <div className="text-right">
      <p className="text-xs font-bold text-emerald-500">{match}% Match</p>
      <div className="w-16 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
        <div className="h-full bg-emerald-500" style={{ width: `${match}%` }} />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black tracking-tight"
          >
            Hi, <span className="text-primary-500">Alex</span>! <Sparkles className="inline-block text-amber-400 mb-2" size={28} />
          </motion.h1>
          <p className="text-slate-500 font-medium">Your career trajectory is looking strong today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Next Goal</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Advanced System Design</p>
          </div>

          <div className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center text-primary-500">
            <Calendar size={24} />
          </div>
        </div>
      </header>

      {/* Gamification Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-amber-500/20 to-orange-600/20 border-amber-500/20 flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
              <Zap size={24} fill="white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Learning Streak</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">12 Days</h3>
            </div>

          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Top 5%</p>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary-600/20 to-blue-600/20 border-primary-500/20 flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
              <Award size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-primary-500 uppercase tracking-widest">Total XP</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">12,450</h3>
            </div>

          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Level 24</p>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/20 flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-purple-500 uppercase tracking-widest">Rank</p>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">#42 Global</h3>
            </div>

          </div>
          <button className="text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors">View Leaderboard</button>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Resume Score" value="82/100" icon={FileText} color="primary" trend="12%" />
        <StatCard title="Skill Level" value="Senior" icon={Award} color="purple" />
        <StatCard title="Interview Readiness" value="74%" icon={Mic2} color="emerald" trend="5%" />
        <StatCard title="Saved Paths" value="12" icon={BookOpen} color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Weekly Learning Activity */}
          <div className="card">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black flex items-center gap-2">
                <TrendingUp size={20} className="text-primary-500" /> Weekly Learning Activity
              </h3>
              <select className="bg-slate-100 dark:bg-slate-900 border-none rounded-xl px-4 py-2 text-xs font-bold text-slate-500 dark:text-slate-400 outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>

            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#0ea5e9' }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#0ea5e9" strokeWidth={4} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skill Radar & Roadmaps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-lg font-black mb-6">Skill Fingerprint</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillData}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                    <Radar name="Skills" dataKey="A" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.4} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card flex flex-col">
              <h3 className="text-lg font-black mb-6">Active Roadmap</h3>
              <div className="space-y-6 flex-1">
                {[
                  { step: 'React Architecture', status: 'completed' },
                  { step: 'TypeScript Advanced', status: 'current' },
                  { step: 'Node.js Performance', status: 'pending' },
                  { step: 'Cloud Deployment', status: 'pending' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i !== 3 && <div className="absolute left-3 top-6 w-[2px] h-full bg-slate-800" />}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${
                      item.status === 'completed' ? 'bg-emerald-500 text-white' : 
                      item.status === 'current' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {item.status === 'completed' ? <CheckCircle2 size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${item.status === 'current' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{item.step}</p>
                      {item.status === 'current' && <p className="text-[10px] text-primary-500 font-bold uppercase tracking-wider">In Progress</p>}
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          {/* AI Mentor Suggestions */}
          <div className="card bg-gradient-to-br from-primary-600/20 to-purple-600/20 border-primary-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl bg-primary-500 flex items-center justify-center text-white">
                <Sparkles size={18} />
              </div>
              <h3 className="font-black text-slate-900 dark:text-white">Mentor Advice</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
              "Alex, your performance in the last System Design assessment was 15% better. Try focusing on 'Caching Strategies' next."
            </p>

            <button className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
              Start Session <ChevronRight size={16} />
            </button>
          </div>

          {/* Recommended Careers */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black">AI Recommendations</h3>
              <ArrowUpRight size={18} className="text-slate-500" />
            </div>
            <div className="space-y-4">
              <RecommendedCareer title="Senior Frontend Engineer" match={98} salary="$140k - $180k" />
              <RecommendedCareer title="Solutions Architect" match={85} salary="$160k - $210k" />
              <RecommendedCareer title="Product Manager (Tech)" match={72} salary="$130k - $170k" />
            </div>
          </div>

          {/* Goals/Tasks */}
          <div className="card">
            <h3 className="text-lg font-black mb-6">Upcoming Goals</h3>
            <div className="space-y-4">
              {[
                { task: 'Mock Interview (AWS)', date: 'Tomorrow, 10:00' },
                { task: 'Resume Review', date: 'Wed, 14:00' },
                { task: 'Algorithm Challenge', date: 'Friday' }
              ].map((goal, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5">
                  <div className="w-1 h-8 rounded-full bg-primary-500" />
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{goal.task}</p>
                    <p className="text-[10px] text-slate-500 font-bold">{goal.date}</p>
                  </div>
                </div>

              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
