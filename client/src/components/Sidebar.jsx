import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  FileText, 
  Map, 
  GraduationCap, 
  LogOut,
  BarChart3,
  Brain,
  Zap,
  Target,
  Shield,
  Trophy,
  Users,
  Presentation as PresentationIcon,
  Sun,
  Moon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';


const NavItem = ({ icon: Icon, label, path, active }) => (
  <Link to={path}>
    <motion.div 
      whileHover={{ x: 5 }}
      whileTap={{ scale: 0.95 }}
      className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
        active 
          ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' 
          : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'
      }`}
    >
      <Icon size={20} className={active ? 'text-white' : 'group-hover:text-primary-400 transition-colors'} />
      <span className="text-sm font-bold">{label}</span>
    </motion.div>
  </Link>
);

const Sidebar = () => {
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();

  
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'AI Mentor', icon: MessageSquare, path: '/chatbot' },
    { name: 'Assessments', icon: Brain, path: '/assessment' },
    { name: 'Live Mentor', icon: Users, path: '/mentor-chat' },
    { name: 'Resume Intel', icon: FileText, path: '/resume' },
    { name: 'Career Path', icon: Target, path: '/recommendations' },
    { name: 'Roadmap', icon: Map, path: '/roadmap' },
    { name: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
    { name: 'Smart Courses', icon: GraduationCap, path: '/courses' },
    { name: 'Admin', icon: Shield, path: '/admin' },
    { name: 'Presentation', icon: PresentationIcon, path: '/presentation' },
  ];

  return (
    <aside className="w-72 h-screen glass border-r border-white/5 hidden lg:flex flex-col p-6 sticky top-0 overflow-y-auto no-scrollbar">
      <div className="flex items-center justify-between px-2 mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <Zap size={22} className="text-white fill-white/20" />
          </div>
          <h1 className="text-xl font-black tracking-tighter text-slate-900 dark:text-white transition-colors">PATHFINDER <span className="text-primary-500">AI</span></h1>
        </div>
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-xl glass border border-white/10 text-slate-500 hover:text-primary-500 transition-all active:scale-90"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>


      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <NavItem
            key={item.path}
            icon={item.icon}
            label={item.name}
            path={item.path}
            active={location.pathname === item.path}
          />
        ))}
      </nav>

      <div className="pt-6 border-t border-white/5 space-y-4">
        <div className="p-4 rounded-2xl bg-primary-600/10 border border-primary-500/10">
          <p className="text-[10px] font-black text-primary-500 uppercase tracking-widest mb-1">Plan</p>
          <p className="text-xs font-bold text-white mb-3">Premium Mentor</p>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary-500" style={{ width: '85%' }} />
          </div>
        </div>
        <button className="flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-500 hover:bg-red-500/10 hover:text-red-500 transition-all w-full text-left group">
          <LogOut size={20} className="group-hover:rotate-180 transition-transform duration-500" />
          <span className="text-sm font-bold">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

