import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Download, ShieldAlert, Lock, Unlock, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Files = ({ user }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [targetUserId, setTargetUserId] = useState(user?.id);
  const [showVulnerability, setShowVulnerability] = useState(false);

  useEffect(() => {
    fetchFiles();
  }, [targetUserId]);

  const fetchFiles = async () => {
    setLoading(true);
    try {
      // El endpoint permite pasar userId por query param (Vulnerable!)
      const response = await axios.get(`/api/files?userId=${targetUserId}`);
      setFiles(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold flex items-center gap-3">
            <FileText className="text-secure-light" size={32} /> 
            Mis Archivos Almacenados
          </h2>
          <p className="text-slate-400 mt-1">Almacenamiento privado y seguro</p>
        </div>
        <button 
          onClick={() => setShowVulnerability(!showVulnerability)}
          className="bg-orange-500/20 text-orange-400 px-4 py-2 rounded-lg text-sm font-bold border border-orange-500/30 transition-all hover:bg-orange-500 hover:text-white"
        >
          {showVulnerability ? 'Ocultar Pista' : 'Pista de Ataque'}
        </button>
      </div>

      {showVulnerability && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8 p-6 bg-orange-950/30 border border-orange-500/50 rounded-2xl"
        >
          <h3 className="text-orange-400 font-bold mb-2 flex items-center gap-2">
            <AlertTriangle size={18} /> Vulnerabilidad: Manipulación de Parámetros B2A (Broken Access)
          </h3>
          <p className="text-sm text-slate-300 mb-4">
            El frontend envía un parámetro <code className="bg-black/50 px-1 font-mono">userId</code> al backend. 
            Prueba a cambiar el valor abajo para ver archivos de otros usuarios (ID 1, 2, 3 son ejemplos).
          </p>
          <div className="flex items-center gap-4">
            <label className="text-xs font-bold uppercase text-slate-500">Consultar archivos del ID:</label>
            <input 
              type="number" 
              value={targetUserId} 
              onChange={(e) => setTargetUserId(e.target.value)}
              className="w-20 bg-slate-800 border-2 border-orange-500/50 rounded-lg p-2 text-center text-white outline-none focus:border-orange-500"
            />
          </div>
        </motion.div>
      )}

      {targetUserId != user?.id && (
        <div className="mb-6 bg-vulnerable/20 border border-vulnerable/50 p-4 rounded-xl flex items-center justify-between text-vulnerable-light">
          <div className="flex items-center gap-3">
            <ShieldAlert />
            <span className="font-bold uppercase tracking-tight">Accediendo a archivos del Usuario ID: {targetUserId}</span>
          </div>
          <button 
            onClick={() => setTargetUserId(user.id)}
            className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full text-white transition-all underline"
          >
            Volver a mis archivos
          </button>
        </div>
      )}

      {loading ? (
        <div className="p-20 flex justify-center"><div className="animate-spin h-10 w-10 border-4 border-vulnerable-light border-t-transparent rounded-full"></div></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {files.length > 0 ? files.map((file) => (
            <motion.div 
              whileHover={{ scale: 1.02 }}
              key={file.id} 
              className="glass p-6 rounded-2xl border border-white/10 hover:border-secure/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-secure/20 text-secure-light rounded-xl">
                    <FileText size={24} />
                  </div>
                  {file.is_private ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-red-400 bg-red-400/10 px-2 py-1 rounded-full">
                      <Lock size={10} /> Privado
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-secure-light bg-secure/10 px-2 py-1 rounded-full">
                      <Unlock size={10} /> Público
                    </span>
                  )}
                </div>
                <h4 className="font-bold text-lg mb-1 truncate">{file.filename}</h4>
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-4">
                  <ArrowRight size={10} /> Propietario ID: {file.user_id}
                </p>
                <div className="bg-black/30 p-3 rounded-lg text-xs text-slate-300 font-mono line-clamp-3">
                  {file.content}
                </div>
              </div>
              <button className="mt-6 w-full flex items-center justify-center gap-2 py-2 bg-white/10 hover:bg-secure hover:text-white rounded-xl text-sm font-bold transition-all">
                <Download size={16} /> Descargar
              </button>
            </motion.div>
          )) : (
            <div className="col-span-full p-20 text-center glass rounded-3xl opacity-50">
              <p>No se encontraron archivos para este usuario.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Files;
