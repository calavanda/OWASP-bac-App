import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import SecurityBanner from './SecurityBanner';
import { motion } from 'framer-motion';

const Layout = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar user={user} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <SecurityBanner />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-900 p-6">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>

        <footer className="bg-slate-800 p-2 text-center text-xs text-slate-500 border-t border-slate-700">
          OWASP Broken Access Control Educational Platform | SOLO USO EDUCATIVO
        </footer>
      </div>
    </div>
  );
};

export default Layout;
