import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  BarChart, 
  PlayCircle, 
  ExternalLink,
  Sparkles,
  TrendingUp,
  Award
} from 'lucide-react';

const CourseCard = ({ course }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -8 }}
    className="card group border-white/5 hover:border-primary-500/30 transition-all flex flex-col"
  >
    <div className="relative h-48 mb-6 overflow-hidden rounded-2xl">
      <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
      <div className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
        {course.platform}
      </div>
      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <div className="flex items-center gap-1 text-amber-400 font-bold text-xs bg-slate-900/80 px-2 py-1 rounded-md">
          <Star size={12} fill="currentColor" /> {course.rating}
        </div>
      </div>
    </div>

    <div className="flex-1 space-y-4">
      <h3 className="text-lg font-bold text-white leading-tight group-hover:text-primary-400 transition-colors">{course.title}</h3>
      <p className="text-xs text-slate-500 line-clamp-2">{course.description}</p>
      
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="flex items-center gap-2 text-slate-400">
          <Clock size={14} className="text-primary-500" />
          <span className="text-[10px] font-bold">{course.duration}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <BarChart size={14} className="text-purple-500" />
          <span className="text-[10px] font-bold">{course.level}</span>
        </div>
      </div>
    </div>

    <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between">
      <span className="text-xl font-black text-white">{course.price}</span>
      <button className="flex items-center gap-2 text-xs font-bold text-primary-500 hover:text-primary-400 transition-colors">
        View Course <ExternalLink size={14} />
      </button>
    </div>
  </motion.div>
);

const Courses = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const courses = [
    {
      id: 1,
      title: "Google Data Analytics Professional Certificate",
      platform: "Coursera",
      rating: 4.8,
      duration: "6 Months",
      level: "Beginner",
      price: "Free",
      description: "Master the basics of data analysis, including SQL, R, and Tableau.",
      image: "https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&q=80&w=400",
      category: "Data Science"
    },
    {
      id: 2,
      title: "Advanced React Patterns & Performance",
      platform: "Udemy",
      rating: 4.9,
      duration: "18 Hours",
      level: "Advanced",
      price: "$19.99",
      description: "Deep dive into hooks, suspense, and scalable architecture.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400",
      category: "Web Development"
    },
    {
      id: 3,
      title: "Machine Learning with Python",
      platform: "edX",
      rating: 4.7,
      duration: "12 Weeks",
      level: "Intermediate",
      price: "Free",
      description: "IBM's official course on ML algorithms and implementation.",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400",
      category: "AI/ML"
    },
    {
      id: 4,
      title: "Complete Cybersecurity Bootcamp",
      platform: "YouTube",
      rating: 4.9,
      duration: "45 Hours",
      level: "All Levels",
      price: "Free",
      description: "A full pathway to becoming a SOC Analyst or Penetration Tester.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400",
      category: "Cybersecurity"
    },
    {
      id: 5,
      title: "Mastering UI/UX Design with Figma",
      platform: "Coursera",
      rating: 4.6,
      duration: "4 Months",
      level: "Beginner",
      price: "Free",
      description: "Google's UX design course focusing on user research and prototyping.",
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=400",
      category: "Design"
    },
    {
      id: 6,
      title: "AWS Cloud Solutions Architect",
      platform: "Udemy",
      rating: 4.8,
      duration: "24 Hours",
      level: "Intermediate",
      price: "$24.99",
      description: "Prepare for the SAA-C03 exam with hands-on labs.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400",
      category: "Cloud Computing"
    }
  ];

  const categories = ["All", "Web Development", "AI/ML", "Data Science", "Cybersecurity", "Cloud Computing", "Design"];

  const filteredCourses = courses.filter(c => 
    (filter === 'All' || c.category === filter) &&
    (c.title.toLowerCase().includes(search.toLowerCase()) || c.platform.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Smart <span className="text-primary-500">Courses</span></h1>
          <p className="text-slate-500 font-medium">AI-curated learning paths from top educational platforms.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="bg-slate-900 border border-white/5 rounded-2xl py-3 pl-12 pr-6 text-sm text-white focus:ring-2 focus:ring-primary-500 outline-none w-full md:w-64 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="p-3 glass border border-white/10 rounded-2xl text-slate-400 hover:text-white transition-all">
            <Filter size={20} />
          </button>
        </div>
      </header>

      {/* Featured/Trending Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card bg-gradient-to-br from-primary-600/20 to-purple-600/20 border-primary-500/20 p-10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-[10px] font-black uppercase tracking-widest">
              <TrendingUp size={14} /> Trending Technology
            </div>
            <h2 className="text-3xl font-black text-white leading-tight">Master Generative AI Architecture with Gemini Pro</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              The demand for AI Engineers has grown by 340% this year. Start this top-rated course and boost your salary potential by 45%.
            </p>
            <button className="btn-primary px-8 py-3 flex items-center gap-2 text-sm shadow-xl shadow-primary-500/20">
              Start Learning Now <PlayCircle size={18} />
            </button>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="absolute inset-0 bg-primary-500/20 blur-3xl rounded-full" />
            <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600" className="relative rounded-3xl border border-white/10 shadow-2xl" alt="AI Feature" />
          </div>
        </div>

        <div className="card space-y-6 flex flex-col justify-center text-center">
          <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <Award size={32} />
          </div>
          <h3 className="text-xl font-black text-white">Earn Professional Credits</h3>
          <p className="text-sm text-slate-500 px-4">
            Complete verified courses and sync your certificates directly to your Pathfinder AI profile.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-xs font-black text-slate-400">C</div>
            <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-xs font-black text-slate-400">U</div>
            <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-xs font-black text-slate-400">X</div>
          </div>
        </div>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
              filter === cat 
                ? 'bg-primary-600 border-primary-500 text-white shadow-lg shadow-primary-600/20' 
                : 'bg-slate-900 border-white/5 text-slate-500 hover:border-white/20 hover:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </AnimatePresence>
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-600">
            <GraduationCap size={40} />
          </div>
          <h3 className="text-xl font-bold text-white">No courses found</h3>
          <p className="text-slate-500">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default Courses;
