import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, PiggyBank, History, User, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const AppLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pb-20 max-w-md mx-auto relative shadow-xl overflow-hidden">
      {/* Dynamic Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-100 px-6 py-3 flex justify-between items-center z-50">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          {({ isActive }) => (
            <>
              <motion.div whileTap={{ scale: 0.9 }}>
                <Home size={22} strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
            </>
          )}
        </NavLink>

        <NavLink to="/savings" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          {({ isActive }) => (
            <>
              <motion.div whileTap={{ scale: 0.9 }}>
                <PiggyBank size={22} strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              <span className="text-[10px] font-medium uppercase tracking-wider">Savings</span>
            </>
          )}
        </NavLink>

        {/* Central Action Button */}
        <div className="relative -top-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200"
          >
            <PlusCircle size={28} />
          </motion.button>
        </div>

        <NavLink to="/transactions" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          {({ isActive }) => (
            <>
              <motion.div whileTap={{ scale: 0.9 }}>
                <History size={22} strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              <span className="text-[10px] font-medium uppercase tracking-wider">History</span>
            </>
          )}
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          {({ isActive }) => (
            <>
              <motion.div whileTap={{ scale: 0.9 }}>
                <User size={22} strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              <span className="text-[10px] font-medium uppercase tracking-wider">Me</span>
            </>
          )}
        </NavLink>
      </nav>
    </div>
  );
};

export default AppLayout;