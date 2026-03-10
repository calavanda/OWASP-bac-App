import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout, Shield, Users, Activity, AlertTriangle, ArrowRight, ExternalLink, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({ logs: 0, users: 4, vulnerabilities: 5 });

  const cards = [
    { title: 'Rol Actual', value: user.role, icon: <Shield className="text-vulnerable-light" />, color: 'bg-vulnerable/20' },
    { title: 'Usuarios en Red', value: stats.users, icon: <Users className="text-blue-400" />, color: 'bg-blue-500/20' },
    { title: 'Vulnerabilidades Demo', value: stats.vulnerabilities, icon: <AlertTriangle className="text-orange-400" />, color: 'bg-orange-500/20' },
    { title: 'Intentos de Acceso', value: 'Live', icon: <Activity className="text-secure-light" />, color: 'bg-secure/20' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-white">Bienvenido, {user.username}</h2>
        <p className="text-slate-400">Panel de control educativo sobre Broken Access Control.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className={`glass p-6 rounded-2xl border border-white/10 ${card.color} bg-opacity-10`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-black/30 rounded-xl">
                {card.icon}
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium">{card.title}</p>
            <p className="text-2xl font-bold text-white mt-1 capitalize">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-8 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Shield size={120} />
          </div>
          <h3 className="text-xl font-bold mb-4">Escenarios de Aprendizaje</h3>
          <div className="space-y-4">
            {[
              { name: 'IDOR en Perfiles', status: 'Vulnerable', desc: 'Manipula IDs en la URL para ver otros perfiles.' },
              { name: 'Privilege Escalation', status: 'Vulnerable', desc: 'Accede al panel de Admin modificando tus cookies.' },
              { name: 'File Access Control', status: 'Vulnerable', desc: 'Lee archivos privados de otros usuarios.' },
              { name: 'CORS Misconfiguration', status: 'Vulnerable', desc: 'Endpoints abiertos a cualquier origen.' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-vulnerable/30 transition-all group">
                <div className="flex items-center gap-4">
                   <div className="w-2 h-2 rounded-full bg-vulnerable shadow-[0_0_8px_rgba(230,0,0,0.8)]"></div>
                   <div>
                     <p className="font-bold text-sm">{s.name}</p>
                     <p className="text-xs text-slate-500">{s.desc}</p>
                   </div>
                </div>
                <ArrowRight size={16} className="text-slate-600 group-hover:text-vulnerable transition-all" />
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border border-white/10 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Info className="text-blue-400" size={20} /> Modo Estudiante
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              La aplicación está diseñada para que explores. No tengas miedo de romper las reglas. Usa las herramientas de desarrollador o interceptores de tráfico (Burp Suite, Proxy) para manipular las peticiones.
            </p>
          </div>
          <div className="space-y-3">
             <button className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all">
               <ExternalLink size={14} /> Leer OWASP Top 10:2021
             </button>
             <button 
                onClick={async () => {
                  if(window.confirm("¿Restaurar base de datos?")) {
                    await axios.post('/api/system/reset');
                    window.location.reload();
                  }
                }}
                className="w-full py-3 bg-red-900/20 hover:bg-red-900/40 text-red-500 border border-red-500/30 rounded-xl text-xs font-bold transition-all"
              >
               Resetear Entorno
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
