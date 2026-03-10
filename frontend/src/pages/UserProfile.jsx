import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Shield, AlertTriangle, Info, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserProfile = ({ user: currentUser }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  const [error, setError] = useState(null);

  const profileId = searchParams.get('id') || currentUser?.id;

  useEffect(() => {
    fetchProfile();
  }, [profileId]);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/user/${profileId}`);
      setProfile(response.data);
    } catch (err) {
      setError('Error al cargar el perfil. ¿Existe este ID?');
    } finally {
      setLoading(false);
    }
  };

  const isOtherUser = profile && profile.id != currentUser?.id;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <User className="text-vulnerable-light" /> 
          Perfil de Usuario
        </h2>
        <button 
          onClick={() => setShowExplanation(!showExplanation)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-all shadow-lg"
        >
          <Info size={16} /> 
          {showExplanation ? 'Ocultar Explicación' : '¿Cómo explotar IDOR aquí?'}
        </button>
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-8 overflow-hidden"
          >
            <div className="bg-blue-900/40 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <h3 className="font-bold text-blue-300 mb-2 flex items-center gap-2">
                <AlertTriangle size={18} /> Vulnerabilidad: IDOR (Insecure Direct Object Reference)
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                El sistema utiliza una referencia directa (el <code className="bg-black/40 px-1 rounded">id</code> en la URL) para obtener los datos del perfil. 
                El servidor <strong>no verifica</strong> si el usuario autenticado tiene permiso para ver el perfil solicitado.
              </p>
              <div className="bg-black/40 p-3 rounded-lg font-mono text-xs space-y-2">
                <p className="text-blue-400 font-bold">// Paso para explotar:</p>
                <p>1. Observa la URL actual: <span className="text-yellow-400">/profile?id={currentUser?.id}</span></p>
                <p>2. Modifica el parámetro <code className="text-vulnerable-light">id</code> por otro número (ej. 1, 2, 3...)</p>
                <p>3. Observarás datos privados de otros usuarios sin ser administrador.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOtherUser && (
        <div className="mb-4 bg-vulnerable/10 border border-vulnerable/30 text-vulnerable-light p-4 rounded-xl flex items-center gap-3 animate-pulse">
          <AlertTriangle />
          <span className="font-bold">¡HAS ACCEDIDO AL PERFIL DE OTRO USUARIO!</span>
        </div>
      )}

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vulnerable"></div>
        </div>
      ) : profile ? (
        <div className="glass rounded-2xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-vulnerable-dark to-slate-800"></div>
          <div className="px-8 pb-8">
            <div className="relative -mt-16 mb-6 flex items-end justify-between">
              <div className="w-32 h-32 rounded-2xl bg-slate-700 border-4 border-slate-900 flex items-center justify-center text-4xl font-bold">
                {profile.username[0].toUpperCase()}
              </div>
              <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${
                profile.role === 'admin' ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-300'
              }`}>
                Rol: {profile.role}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-500 uppercase font-bold tracking-widest">Nombre de Usuario</label>
                  <p className="text-xl font-semibold flex items-center gap-2">
                    <User size={18} className="text-slate-500" /> {profile.username}
                  </p>
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email (Dato Privado)</label>
                  <p className="text-xl font-semibold flex items-center gap-2">
                    <Mail size={18} className="text-slate-500" /> {profile.email}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10 self-start">
                <h4 className="flex items-center gap-2 font-bold mb-3 text-sm">
                  <Shield size={16} /> Metadatos de Seguridad
                </h4>
                <ul className="text-xs space-y-2 text-slate-400">
                  <li>ID de Base de Datos: <span className="text-white font-mono">{profile.id}</span></li>
                  <li>Última modificación: Hoy</li>
                  <li>Visibilidad: <span className="text-secure">Privado</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center p-12 glass rounded-2xl text-red-400">
          <AlertTriangle size={48} className="mx-auto mb-4 opacity-50" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
