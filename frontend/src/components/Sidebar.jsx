import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  User, 
  FileText, 
  Settings, 
  ShieldCheck, 
  LogOut, 
  Activity,
  Award
} from 'lucide-react';

const Sidebar = ({ user, onLogout }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <Home size={20} />, path: '/', roles: ['user', 'premium', 'admin', 'superadmin'] },
    { name: 'Mi Perfil', icon: <User size={20} />, path: '/profile', roles: ['user', 'premium', 'admin', 'superadmin'] },
    { name: 'Mis Archivos', icon: <FileText size={20} />, path: '/files', roles: ['user', 'premium', 'admin', 'superadmin'] },
    { name: 'Suscripción', icon: <Award size={20} />, path: '/premium', roles: ['premium', 'admin', 'superadmin'] },
    { name: 'Admin Panel', icon: <ShieldCheck size={20} />, path: '/admin', roles: ['admin', 'superadmin'] },
    { name: 'Logs de Seguridad', icon: <Activity size={20} />, path: '/logs', roles: ['superadmin'] },
  ];

  return (
    <div className="w-64 glass h-full flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-extrabold text-vulnerable-light flex items-center gap-2">
          <ShieldCheck /> OWASP BAC
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Demo Platform</p>
      </div>

      <nav className="flex-1 mt-4 px-3 space-y-1">
        {menuItems.map((item) => {
          // NOTA: Implementamos la "vulnerabilidad" aquí. 
          // A veces mostramos botones que el usuario no debería ver 
          // o permitimos que el usuario lo vea por error.
          const isVisible = item.roles.includes(user?.role);
          
          return isVisible ? (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  isActive 
                    ? 'bg-vulnerable text-white shadow-lg' 
                    : 'text-slate-400 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ) : null;
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-vulnerable-light font-bold">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">{user?.username}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-400 rounded-lg hover:bg-vulnerable/20 hover:text-vulnerable-light transition-all"
        >
          <LogOut size={20} /> Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
