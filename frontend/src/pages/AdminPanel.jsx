import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layout as LayoutIcon, Users, Settings, AlertCircle, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminPanel = ({ user }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      // Intentamos acceder al endpoint de admin
      const response = await axios.get('/api/admin/users');
      setUsers(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Acceso Denegado');
    } finally {
      setLoading(false);
    }
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'superadmin';

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold flex items-center gap-3">
            <ShieldCheck className="text-vulnerable-light" size={32} /> 
            Panel de Administración
          </h2>
          <p className="text-slate-400 mt-1">Gestión centralizada de usuarios y configuración</p>
        </div>
        
        <button 
          onClick={() => setShowExplanation(!showExplanation)}
          className="bg-vulnerable/20 hover:bg-vulnerable text-vulnerable-light hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all border border-vulnerable/30"
        >
          {showExplanation ? 'Ocultar Vulnerabilidad' : 'Revelar Fallo de Acceso'}
        </button>
      </div>

      {showExplanation && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 p-6 bg-orange-950/30 border border-orange-500/50 rounded-2xl"
        >
          <h3 className="text-orange-400 font-bold mb-3 flex items-center gap-2 text-lg">
            <AlertCircle size={20} /> Escalada de Privilegios Vertical
          </h3>
          <p className="text-slate-300 text-sm mb-4 leading-relaxed">
            Este panel debería ser inaccesible para usuarios normales. Sin embargo, el servidor solo verifica la cookie <code className="bg-black/50 px-1 font-mono">role</code>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-black/30 p-4 rounded-xl">
              <p className="text-xs font-bold text-orange-300 uppercase mb-2">Código Vulnerable (Server):</p>
              <pre className="text-[10px] text-red-300 font-mono">
{`app.get('/api/admin/users', (req, res) => {
  const role = req.cookies.role; // ¡Manipulable!
  if (role !== 'admin') {
     return res.status(403).send('Forbidden');
  }
  // ... retorna datos sensibles
});`}
              </pre>
            </div>
            <div className="bg-black/30 p-4 rounded-xl">
              <p className="text-xs font-bold text-secure-light uppercase mb-2">Solución Segura:</p>
              <pre className="text-[10px] text-secure-light font-mono">
{`app.get('/api/admin/users', checkAuth, (req, res) => {
  // Obtener rol de la sesión real en BD o JWT validado
  const user = await db.users.find(req.user.id);
  if (user.role !== 'admin') {
     return res.status(403).send('Forbidden');
  }
  // ...
});`}
              </pre>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white/5 rounded italic text-xs text-slate-400">
            <strong>Reto:</strong> Si eres un "usuario normal", intenta usar las herramientas de desarrollador del navegador (F12) para cambiar tu cookie <code className="text-blue-400">role</code> a <code className="text-red-400">admin</code> y refresca esta página.
          </div>
        </motion.div>
      )}

      {error ? (
        <div className="flex flex-col items-center justify-center p-20 glass rounded-3xl border-red-500/20">
          <div className="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mb-6">
            <EyeOff size={40} />
          </div>
          <h3 className="text-2xl font-bold text-red-500 mb-2">Acceso Denegado</h3>
          <p className="text-slate-400 text-center max-w-sm">
            Lo sentimos, tu rol actual (<span className="text-white font-bold">{user?.role}</span>) no tiene permisos para ver esta sección.
          </p>
          <div className="mt-8 p-4 bg-white/5 rounded font-mono text-xs text-slate-500 border border-white/5">
            403 Forbidden: Request from role "{user?.role}" rejected.
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <h4 className="font-bold flex items-center gap-2 italic">
                <Users size={18} /> Base de Datos de Usuarios (Confidencial)
              </h4>
              <span className="text-xs px-2 py-1 bg-vulnerable/20 text-vulnerable-light rounded-full border border-vulnerable/30 uppercase tracking-tighter font-bold">Nivel de Acceso: Admin</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs uppercase text-slate-500 bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Usuario</th>
                    <th className="px-6 py-3">Password (TEXTO PLANO!)</th>
                    <th className="px-6 py-3">Rol</th>
                    <th className="px-6 py-3">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-400">{u.id}</td>
                      <td className="px-6 py-4 font-bold">{u.username}</td>
                      <td className="px-6 py-4"><span className="bg-red-900/40 text-red-300 px-2 py-1 rounded font-mono">{u.password}</span></td>
                      <td className="px-6 py-4 text-xs font-bold uppercase">{u.role}</td>
                      <td className="px-6 py-4 text-slate-400">{u.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl border-vulnerable/20 border">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Settings size={18} /> Configuración Crítica del Sistema
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-black/20 rounded-lg">
                  <div>
                    <p className="text-sm font-bold">Modo Mantenimiento</p>
                    <p className="text-xs text-slate-500">Desactiva el acceso a todos los usuarios</p>
                  </div>
                  <div className="w-12 h-6 bg-slate-700 rounded-full cursor-not-allowed"></div>
                </div>
                <div className="p-3 bg-black/20 rounded-lg border border-vulnerable/30">
                  <p className="text-sm font-bold text-vulnerable-light">Fuerza Bruta en Endpoint Config</p>
                  <p className="text-xs text-slate-400 mb-3 italic">Simular ataque de reseteo (sin rate-limit)</p>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Secret Key..." className="bg-slate-900 border border-slate-700 rounded p-2 text-xs flex-1 outline-none focus:border-vulnerable" />
                    <button className="bg-vulnerable px-3 py-2 rounded text-xs font-bold">Reset</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border-blue-500/20 border">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Eye size={18} /> Visibilidad de Logs
              </h4>
              <p className="text-xs text-slate-400 mb-4 italic">Solo los Administradores deberían ver quién está intentando acceder a qué.</p>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                {users.length > 0 && Array.from({length: 5}).map((_, i) => (
                  <div key={i} className="text-[10px] p-2 bg-white/5 rounded border-l-2 border-vulnerable">
                    <span className="text-slate-500">[2026-01-15 10:55]</span> ACCESO DENEGADO a <span className="text-white">/api/admin/users</span> - Usuario: <span className="text-yellow-400">usuario1</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
