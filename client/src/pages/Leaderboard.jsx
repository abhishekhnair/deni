import React from 'react';
import { 
  Trophy, 
  Medal, 
  Crown, 
  Zap, 
  Award, 
  TrendingUp, 
  ChevronRight, 
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'framer-motion';

const Leaderboard = () => {
  const leaders = [
    { id: 1, name: 'Alex Johnson', xp: 12450, streak: 12, rank: 1, avatar: 'A' },
    { id: 2, name: 'Sarah Smith', xp: 11200, streak: 45, rank: 2, avatar: 'S' },
    { id: 3, name: 'Mike Ross', xp: 10800, streak: 8, rank: 3, avatar: 'M' },
    { id: 4, name: 'Emily Davis', xp: 9500, streak: 22, rank: 4, avatar: 'E' },
    { id: 5, name: 'David Wilson', xp: 8900, streak: 15, rank: 5, avatar: 'D' },
    { id: 6, name: 'James Bond', xp: 8700, streak: 30, rank: 6, avatar: 'J' },
    { id: 7, name: 'Chris Evans', xp: 8200, streak: 5, rank: 7, avatar: 'C' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Global <span className="text-primary-500">Leaderboard</span></h1>
          <p className="text-slate-500 font-medium">Top performing students in the Pathfinder AI community.</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4 border-amber-500/20">
            <Trophy className="text-amber-500" size={24} />
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase">Your Rank</p>
              <p className="text-lg font-black text-white">#42</p>
            </div>
          </div>
        </div>
      </header>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto pt-12">
        {/* Rank 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-slate-900/50 order-2 md:order-1 h-64 flex flex-col items-center justify-center space-y-4 border-slate-700/50"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-xl font-bold text-white border-4 border-slate-600 shadow-xl">S</div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-slate-500 flex items-center justify-center text-white border-2 border-slate-900"><Medal size={16} /></div>
          </div>
          <div className="text-center">
            <h3 className="font-black text-white">Sarah Smith</h3>
            <p className="text-xs font-bold text-slate-500">11,200 XP</p>
          </div>
          <div className="px-4 py-1 bg-slate-800 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank 2</div>
        </motion.div>

        {/* Rank 1 */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card bg-gradient-to-br from-primary-600/20 to-purple-600/20 order-1 md:order-2 h-80 flex flex-col items-center justify-center space-y-6 border-primary-500/30 shadow-2xl shadow-primary-500/10"
        >
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-primary-600 flex items-center justify-center text-3xl font-bold text-white border-4 border-primary-500 shadow-2xl">A</div>
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-amber-500 animate-bounce"><Crown size={40} /></div>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-black text-white">Alex Johnson</h3>
            <p className="text-sm font-bold text-primary-400">12,450 XP</p>
          </div>
          <div className="px-6 py-2 bg-primary-600 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-primary-600/20">Rank 1</div>
        </motion.div>

        {/* Rank 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-slate-900/50 order-3 h-56 flex flex-col items-center justify-center space-y-4 border-slate-700/50"
        >
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-xl font-bold text-white border-4 border-slate-600 shadow-xl">M</div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-orange-700 flex items-center justify-center text-white border-2 border-slate-900"><Award size={16} /></div>
          </div>
          <div className="text-center">
            <h3 className="font-black text-white">Mike Ross</h3>
            <p className="text-xs font-bold text-slate-500">10,800 XP</p>
          </div>
          <div className="px-4 py-1 bg-slate-800 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank 3</div>
        </motion.div>
      </div>

      {/* Full Leaderboard Table */}
      <div className="card max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-xl text-xs font-bold">Global</button>
            <button className="px-4 py-2 hover:bg-white/5 text-slate-500 rounded-xl text-xs font-bold transition-all">University</button>
            <button className="px-4 py-2 hover:bg-white/5 text-slate-500 rounded-xl text-xs font-bold transition-all">Friends</button>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input type="text" placeholder="Search students..." className="bg-slate-900 border border-white/5 rounded-xl py-2 pl-9 pr-4 text-xs text-white outline-none focus:ring-1 focus:ring-primary-500" />
          </div>
        </div>

        <div className="space-y-4">
          {leaders.map((user, i) => (
            <motion.div 
              key={user.id}
              whileHover={{ x: 10 }}
              className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                user.id === 1 ? 'bg-primary-600/10 border border-primary-500/20' : 'bg-white/5 border border-transparent hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-6">
                <span className={`w-6 text-center text-sm font-black ${i < 3 ? 'text-primary-500' : 'text-slate-500'}`}>
                  {i + 1}
                </span>
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    i === 0 ? 'bg-primary-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {user.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{user.name}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                      <Zap size={10} className="text-amber-500" /> {user.streak} Day Streak
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-right hidden sm:block">
                  <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">XP Points</p>
                  <p className="text-sm font-black text-white">{user.xp.toLocaleString()}</p>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-xl text-slate-500"><ChevronRight size={18} /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
