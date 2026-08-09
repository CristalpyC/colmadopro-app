'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ClienteResponseDto } from '../types';
import { CloseIcon, DollarIcon, CheckIcon } from './Icons';

interface RegisterAbonoModalProps {
  customer: ClienteResponseDto;
  isOpen: boolean;
  onClose: () => void;
}

export default function RegisterAbonoModal({ customer, isOpen, onClose }: RegisterAbonoModalProps) {
  const { registerAbono } = useApp();
  const [monto, setMonto] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const montoNum = parseFloat(monto) || 0;
  const nuevoBalance = Math.max(0, customer.balancePendiente - montoNum);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (montoNum <= 0) return;

    setSubmitting(true);
    try {
      await registerAbono(customer.id, montoNum);
      setMonto('');
      onClose();
    } catch {
      // Error handled in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* ENCABEZADO TIPO RECIBO DE ABONO */}
        <div className="bg-[#16A34A] text-white px-6 py-4 flex items-center justify-between border-b-4 border-emerald-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-black text-sm">
              <DollarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">
                Registrar Abono
              </h3>
              <p className="text-xs text-emerald-100 font-medium">
                Cliente: <span className="font-bold">{customer.apodo || customer.nombre}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-100 hover:text-white transition p-1 rounded-lg hover:bg-emerald-800/50 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* TARJETA CON BALANCE ACTUAL Y PREVIEW */}
          <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E2DCD2] space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-600 font-medium">
              <span>Balance Actual Deuda:</span>
              <span className="font-extrabold text-[#D92626] text-sm">
                RD$ {customer.balancePendiente.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600 font-medium pt-2 border-t border-[#E5E0D8]">
              <span>Nuevo Balance Estimado:</span>
              <span className="font-black text-[#16A34A] text-base">
                RD$ {nuevoBalance.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Monto del Abono (RD$) *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 font-bold">
                RD$
              </span>
              <input
                type="number"
                step="any"
                min="1"
                max={customer.balancePendiente}
                required
                autoFocus
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                placeholder="0.00"
                className="w-full pl-12 pr-4 py-3 bg-white border-2 border-[#16A34A] rounded-xl text-xl font-black text-[#16A34A] focus:ring-2 focus:ring-[#16A34A] focus:outline-none transition"
              />
            </div>
          </div>

          {/* ACCESOS RÁPIDOS A MONTOS */}
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide block mb-1.5">
              Accesos Rápidos de Pago:
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMonto('100')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition cursor-pointer"
              >
                + RD$ 100
              </button>
              <button
                type="button"
                onClick={() => setMonto('500')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition cursor-pointer"
              >
                + RD$ 500
              </button>
              <button
                type="button"
                onClick={() => setMonto('1000')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition cursor-pointer"
              >
                + RD$ 1,000
              </button>
              <button
                type="button"
                onClick={() => setMonto(customer.balancePendiente.toString())}
                className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-black border border-emerald-300 transition cursor-pointer"
              >
                Saldar Todo
              </button>
            </div>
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
              disabled={submitting || montoNum <= 0}
              className="bg-[#16A34A] hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              <CheckIcon className="w-4 h-4" />
              <span>{submitting ? 'Guardando Abono...' : 'Confirmar Abono'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
