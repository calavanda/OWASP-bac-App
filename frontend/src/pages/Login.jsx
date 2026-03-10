import React, { useState } from 'react';
import axios from 'axios';
import { ShieldAlert, Lock, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('/api/login', { username, password });
      onLogin(response.data.user);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 border-t-8 border-vulnerable">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass w-full max-w-md p-8 rounded-2xl"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-vulnerable/20 text-vulnerable-light rounded-2xl mb-4">
            <ShieldAlert size={32} />
          </div>
          <h2 className="text-3xl font-extrabold text-white">OWASP BAC Demo</h2>
          <p className="text-slate-400 mt-2">Plataforma de entrenamiento en Control de Acceso Deficiente</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm mb-6 flex items-center gap-2">
            <ShieldAlert size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Usuario</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-vulnerable outline-none transition-all"
                placeholder="usuario1, admin, etc."
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-vulnerable outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>
            <p className="text-xs text-slate-500 mt-2 italic">* Las contraseñas se almacenan en texto plano en esta demo.</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-vulnerable hover:bg-vulnerable-dark text-white font-bold py-3 rounded-lg shadow-lg shadow-vulnerable/20 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Iniciando...' : 'Entrar al Entorno'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-3">Cuentas de prueba:</p>
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="p-2 bg-white/5 rounded border border-white/5">usuario1:contraseña1</div>
            <div className="p-2 bg-white/5 rounded border border-white/5">admin:admin123</div>
            <div className="p-2 bg-white/5 rounded border border-white/5">premium1:premium123</div>
            <div className="p-2 bg-white/5 rounded border border-white/5">superadmin:super123</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
