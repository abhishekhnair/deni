import Sidebar from './Sidebar';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-y-auto p-4 md:p-8 relative">
        {/* Floating Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary-600/5 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600/5 blur-[150px] rounded-full pointer-events-none -z-10 animate-pulse [animation-delay:2s]" />

        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;
