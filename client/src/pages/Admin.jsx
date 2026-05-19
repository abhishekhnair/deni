import React, { useState } from 'react';
import { 
  Users, 
  BarChart3, 
  MessageSquare, 
  Database, 
  FileText, 
  Settings, 
  TrendingUp, 
  UserCheck, 
  Clock, 
  Search, 
  MoreVertical,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'framer-motion';

const adminStats = [
  { label: 'Total Students', value: '12,482', trend: '+12%', icon: Users, color: 'primary' },
  { label: 'Active Today', value: '1,204', trend: '+5%', icon: UserCheck, color: 'emerald' },
  { label: 'AI Sessions', value: '45.2k', trend: '+18%', icon: MessageSquare, color: 'purple' },
  { label: 'Completion Rate', value: '68%', trend: '-2%', icon: TrendingUp, color: 'orange' },
];

const careerTrendData = [
  { name: 'AI/ML', value: 400 },
  { name: 'Full Stack', value: 300 },
  { name: 'Cyber', value: 200 },
  { name: 'Data Sci', value: 278 },
  { name: 'DevOps', value: 189 },
];

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

const Admin = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const users = [
    { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'Student', status: 'Active', joined: '2026-01-12' },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'Student', status: 'Inactive', joined: '2026-02-15' },
    { id: 3, name: 'Mike Ross', email: 'mike@example.com', role: 'Admin', status: 'Active', joined: '2025-11-20' },
    { id: 4, name: 'Emily Davis', email: 'emily@example.com', role: 'Student', status: 'Active', joined: '2026-03-05' },
    { id: 5, name: 'David Wilson', email: 'david@example.com', role: 'Student', status: 'Pending', joined: '2026-04-10' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Admin <span className="text-primary-500">Control Center</span></h1>
          <p className="text-slate-500 font-medium">Global platform analytics and management.</p>
        </div>
        <div className="flex gap-4">
          <button className="glass px-6 py-3 rounded-2xl text-xs font-bold text-white flex items-center gap-2 hover:bg-white/5 transition-all">
            <Download size={16} /> Export Reports
          </button>
          <button className="bg-primary-600 hover:bg-primary-700 px-6 py-3 rounded-2xl text-xs font-bold text-white flex items-center gap-2 transition-all">
            <Settings size={16} /> Platform Settings
          </button>
        </div>
      </header>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat, i) => (
          <div key={i} className="card relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color}-500/5 blur-3xl rounded-full -mr-10 -mt-10`} />
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl bg-${stat.color}-500/10 text-${stat.color}-500`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-white">{stat.value}</h3>
                  <span className={`text-[10px] font-bold ${stat.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'} flex items-center`}>
                    {stat.trend.startsWith('+') ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {stat.trend}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* User Management Table */}
          <div className="card">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <h3 className="text-lg font-black text-white">User Management</h3>
              <div className="flex gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input type="text" placeholder="Search users..." className="bg-slate-900 border border-white/5 rounded-xl py-2 pl-9 pr-4 text-xs text-white outline-none focus:ring-1 focus:ring-primary-500" />
                </div>
                <button className="p-2 glass rounded-xl text-slate-500"><Filter size={14} /></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-800">
                    <th className="pb-4 px-2">User</th>
                    <th className="pb-4 px-2">Role</th>
                    <th className="pb-4 px-2">Status</th>
                    <th className="pb-4 px-2">Joined</th>
                    <th className="pb-4 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {users.map((user) => (
                    <tr key={user.id} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-600/20 text-primary-500 flex items-center justify-center font-bold text-xs">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-white">{user.name}</p>
                            <p className="text-[10px] text-slate-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-2 text-xs font-medium text-slate-400">{user.role}</td>
                      <td className="py-4 px-2">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                          user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 
                          user.status === 'Inactive' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-2 text-xs text-slate-500">{user.joined}</td>
                      <td className="py-4 px-2 text-right">
                        <button className="p-2 hover:bg-white/10 rounded-lg text-slate-500"><MoreVertical size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Platform Performance */}
          <div className="card">
            <h3 className="text-lg font-black text-white mb-8">Platform Traffic (Global)</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[
                  { name: 'Jan', users: 4000, ai: 2400 },
                  { name: 'Feb', users: 3000, ai: 1398 },
                  { name: 'Mar', users: 2000, ai: 9800 },
                  { name: 'Apr', users: 2780, ai: 3908 },
                  { name: 'May', users: 1890, ai: 4800 },
                  { name: 'Jun', users: 2390, ai: 3800 },
                ]}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="users" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar Analytics */}
        <div className="space-y-8">
          {/* Most Recommended Careers */}
          <div className="card">
            <h3 className="text-lg font-black text-white mb-8">Skill Demand Trends</h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={careerTrendData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {careerTrendData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
              {careerTrendData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="font-bold text-slate-400">{item.name}</span>
                  </div>
                  <span className="font-black text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions / System Health */}
          <div className="card bg-slate-900 border-white/5">
            <h3 className="text-sm font-black text-white mb-6 uppercase tracking-widest">System Health</h3>
            <div className="space-y-6">
              {[
                { label: 'API Gateway', status: 'Healthy', val: 100 },
                { label: 'Gemini AI Node', status: 'Stable', val: 98 },
                { label: 'DB Connection', status: 'Healthy', val: 100 },
              ].map((sys, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-slate-500">{sys.label}</span>
                    <span className="text-emerald-500">{sys.status}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${sys.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Database Management Card */}
          <div className="card border-primary-500/20 bg-primary-600/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center text-white">
                <Database size={18} />
              </div>
              <h3 className="font-black text-white">Career DB</h3>
            </div>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Last sync: 2 hours ago. Updated 45 career paths and 120 certifications.
            </p>
            <button className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all">
              Update Database
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
