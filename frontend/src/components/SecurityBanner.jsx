import React from 'react';
import { AlertTriangle } from 'lucide-react';

const SecurityBanner = () => {
  return (
    <div className="bg-vulnerable px-4 py-2 text-white flex items-center justify-center space-x-2 animate-pulse shadow-lg z-50">
      <AlertTriangle size={20} />
      <span className="font-bold tracking-wider">
        ENTORNO DE PRUEBA - NO USAR CON DATOS REALES - VULNERABLE POR DISEÑO
      </span>
      <AlertTriangle size={20} />
    </div>
  );
};

export default SecurityBanner;
