import React from 'react';
import { StoreIcon } from './Icons';

export default function ColmadoLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] py-16 px-4">
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-[#1E3A8A] flex items-center justify-center text-white shadow-xl animate-bounce">
          <StoreIcon className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#D92626] border-2 border-white flex items-center justify-center animate-ping" />
      </div>
      
      <h3 className="text-xl font-bold text-[#1E3A8A] mb-2 tracking-tight">
        Conectando con colmadoPro...
      </h3>
      <p className="text-sm text-slate-500 max-w-xs text-center font-medium">
        Cargando datos en tiempo real desde el backend .NET 10
      </p>

      <div className="mt-8 w-48 h-1.5 bg-[#E5E0D8] rounded-full overflow-hidden">
        <div className="h-full bg-[#1E3A8A] rounded-full animate-pulse-subtle w-2/3" />
      </div>
    </div>
  );
}
