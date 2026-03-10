import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, ShieldAlert, ShieldCheck, Clock, Terminal, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const SecurityLogs = ({ user }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000); // Live updates
    return () => clearInterval(interval);
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await axios.get('/api/security-logs');
      setLogs(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'superadmin') {
    return (
      <div className="flex flex-col items-center justify-center p-20 glass rounded-3xl border-red-500/20">
        <ShieldAlert size={48} className="text-red-500 mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Acceso Restringido</h3>
        <p className="text-slate-400 text-center">Este panel de Logs solo es visible para el <strong>SuperAdministrador</strong>.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold flex items-center gap-3">
            <Activity className="text-vulnerable-light" size={32} /> 
            Monitor de Seguridad en Tiempo Real
          </h2>
          <p className="text-slate-400 mt-1">Logs de acceso capturados por el servidor (Intrusiones y Actividad)</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-vulnerable/20 text-vulnerable-light rounded-full text-xs font-bold animate-pulse">
          <div className="w-2 h-2 bg-vulnerable rounded-full"></div> ESCUCHANDO ACTIVIDAD...
        </div>
      </div>

      <div className="glass rounded-2xl border border-white/10 overflow-hidden">
        <div className="bg-slate-800 p-4 border-b border-white/10 flex items-center gap-3">
          <Terminal size={18} className="text-slate-500" />
          <span className="text-xs font-mono uppercase text-slate-400 tracking-widest">System Security Audit Log</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-900/50 text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Evento</th>
                <th className="px-6 py-4">Usuario</th>
                <th className="px-6 py-4">Detalles</th>
                <th className="px-6 py-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((log) => (
                <tr key={log.id} className={`${log.was_allowed ? 'text-slate-300' : 'text-vulnerable-light bg-vulnerable/5'}`}>
                  <td className="px-6 py-4 whitespace-nowrap opacity-60 flex items-center gap-2">
                    <Clock size={12} /> {new Date(log.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 font-bold">{log.event_type}</td>
                  <td className="px-6 py-4">
                    <span className="bg-white/5 px-2 py-1 rounded">{log.username}</span>
                  </td>
                  <td className="px-6 py-4 opacity-80">{log.details}</td>
                  <td className="px-6 py-4">
                    {log.was_allowed ? (
                      <span className="flex items-center gap-1 text-secure-light">
                        <ShieldCheck size={14} /> Permitido
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-vulnerable-light font-bold">
                        <ShieldAlert size={14} /> Bloqueado
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {logs.length === 0 && (
          <div className="p-20 text-center text-slate-500 italic">No hay actividad reciente capturada.</div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-blue-900/10 border border-blue-500/20 rounded-2xl">
          <h4 className="font-bold text-blue-300 mb-2 flex items-center gap-2">
            <Info size={18} /> ¿Cómo funciona este log?
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Cada vez que un endpoint del backend es consultado, el middleware de seguridad registra quién hizo la petición y si el servidor la aceptó o no. Si un usuario intenta acceder a un recurso sin el rol adecuado (vía manipulación), verás el acceso aquí.
          </p>
        </div>
        <div className="p-6 bg-vulnerable/5 border border-vulnerable/20 rounded-2xl">
          <h4 className="font-bold text-vulnerable-light mb-2 flex items-center gap-2 text-sm italic">
            Tip para el Instructor
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Puedes proyectar esta pantalla durante un taller mientras los estudiantes intentan "hackear" el sistema para mostrar en tiempo real la visibilidad que tiene un equipo de seguridad (Blue Team).
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecurityLogs;
