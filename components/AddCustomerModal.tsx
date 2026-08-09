'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CloseIcon, UserPlusIcon } from './Icons';

interface AddCustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddCustomerModal({ isOpen, onClose }: AddCustomerModalProps) {
  const { addCustomer } = useApp();

  const [nombre, setNombre] = useState('');
  const [apodo, setApodo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [limiteCredito, setLimiteCredito] = useState('3000');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    setSubmitting(true);
    try {
      await addCustomer({
        nombre: nombre.trim(),
        apodo: apodo.trim() || nombre.trim(),
        telefono: telefono.trim(),
        limiteCredito: parseFloat(limiteCredito) || 1000
      });

      // Limpiar formulario y cerrar
      setNombre('');
      setApodo('');
      setTelefono('');
      setLimiteCredito('3000');
      onClose();
    } catch {
      // Error handled in AppContext
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* ENCABEZADO ESTILO LA LIBRETA DEL FIADO */}
        <div className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#16A34A]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#16A34A] flex items-center justify-center font-black text-sm">
              +
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">
                Nuevo Cliente Fiado
              </h3>
              <p className="text-xs text-blue-200">Agregar a La Libreta de colmadoPro</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-blue-200 hover:text-white transition p-1 rounded-lg hover:bg-blue-800/50 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Nombre Completo *
            </label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. María de la Cruz, Ramón Almonte..."
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E3A8A] uppercase mb-1">
              Apodo / Cómo le dicen en el Colmado * (Importante)
            </label>
            <input
              type="text"
              required
              value={apodo}
              onChange={(e) => setApodo(e.target.value)}
              placeholder="Ej. 'Doña Mary', 'El Primo', 'Don Mon'..."
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border-2 border-[#1E3A8A] rounded-xl text-sm font-extrabold text-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
            <p className="text-[11px] text-slate-500 mt-1">El apodo se mostrará como el identificador principal en las tarjetas de la libreta.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Teléfono de Contacto
            </label>
            <input
              type="tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="809-555-0199"
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Límite de Crédito Autorizado (RD$) *
            </label>
            <input
              type="number"
              step="any"
              min="100"
              required
              value={limiteCredito}
              onChange={(e) => setLimiteCredito(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-black text-[#16A34A] focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
          </div>

          {/* BOTONES DE ACCIÓN */}
          <div className="pt-4 flex items-center justify-end space-x-3 border-t border-[#F1ECE3]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#16A34A] hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              <UserPlusIcon className="w-4 h-4" />
              <span>{submitting ? 'Registrando...' : 'Registrar Cliente'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
