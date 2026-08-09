'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StoreIcon, CheckIcon } from './Icons';

export default function LoginScreen() {
  const { login } = useApp();
  const [email, setEmail] = useState('admin@colmadopro.do');
  const [password, setPassword] = useState('Password123!');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('admin@colmadopro.do');
    setPassword('Password123!');
    setLoading(true);
    try {
      await login('admin@colmadopro.do', 'Password123!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#FAF7F2] p-4 relative overflow-hidden">
      
      {/* DECORACIÓN SUPERIOR ESTILO LETRERO DE COLMADO */}
      <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-[#D92626] via-[#F59E0B] to-[#16A34A]" />

      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-[#1E3A8A] shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in duration-300">
        
        {/* ENCABEZADO DE LOGIN COLMADO CHIC */}
        <div className="bg-[#1E3A8A] text-white p-8 text-center border-b-4 border-[#D92626] relative">
          <div className="w-16 h-16 rounded-2xl bg-[#D92626] text-white flex items-center justify-center font-black text-3xl shadow-lg mx-auto mb-3 border-2 border-white/20">
            cP
          </div>
          <h2 className="text-3xl font-black tracking-tight drop-shadow-sm">
            colmado<span className="text-[#F59E0B]">Pro</span>
          </h2>
          <p className="text-xs text-blue-200 mt-1 font-medium">
            Acceso al Sistema de Gestión de Inventario y Fiados
          </p>
        </div>

        {/* TARJETA DE CREDENCIALES DE PRUEBA VISIBLES */}
        <div className="p-6 space-y-6">
          <div className="bg-[#FAF7F2] p-4 rounded-2xl border-2 border-dashed border-[#E2DCD2] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-[#1E3A8A] uppercase tracking-wider">
                💡 Credenciales de Prueba (Demo)
              </span>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-200">
                Profesor & Evaluadores
              </span>
            </div>

            <div className="text-xs space-y-1 font-mono text-slate-700">
              <div className="flex justify-between">
                <span className="text-slate-500">Usuario:</span>
                <span className="font-bold text-[#1E3A8A]">admin@colmadopro.do</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Contraseña:</span>
                <span className="font-bold text-[#D92626]">Password123!</span>
              </div>
            </div>

            {/* BOTÓN PROMINENTE DE INGRESO RÁPIDO DEMO */}
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full mt-2 bg-[#16A34A] hover:bg-emerald-700 text-white py-3 rounded-xl font-black text-sm shadow-md transition flex items-center justify-center space-x-2 cursor-pointer active:scale-98"
            >
              <CheckIcon className="w-5 h-5 text-white" />
              <span>⚡ Ingreso Rápido de Prueba (Demo User)</span>
            </button>
          </div>

          {/* FORMULARIO DE ACCESO MANUAL */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Correo Electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@colmadopro.do"
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1E3A8A] hover:bg-blue-900 text-white py-3.5 rounded-xl font-black text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer active:scale-98"
            >
              <span>{loading ? 'Iniciando Sesión...' : 'Iniciar Sesión'}</span>
            </button>
          </form>
        </div>

        {/* PIE DE PÁGINA DEL LOGIN */}
        <div className="bg-[#FAF7F2] p-4 text-center border-t border-[#E5E0D8] text-xs text-slate-500 font-medium">
          Desarrollado para Colmados Dominicanos por <strong className="text-[#1E3A8A]">Cristal Tavárez Novas</strong>
        </div>
      </div>
    </div>
  );
}
