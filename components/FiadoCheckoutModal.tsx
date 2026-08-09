'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ClienteResponseDto } from '../types';
import { CloseIcon, NotebookIcon, CheckIcon, WarningIcon } from './Icons';

interface FiadoCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  onSuccess: (customer: ClienteResponseDto) => void;
}

export default function FiadoCheckoutModal({
  isOpen,
  onClose,
  totalAmount,
  onSuccess
}: FiadoCheckoutModalProps) {
  const { customers, cart, processFiadoSale } = useApp();
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    customers.length > 0 ? customers[0].id : null
  );
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId || !selectedCustomer) return;

    setSubmitting(true);
    try {
      await processFiadoSale(selectedCustomerId, cart, totalAmount);
      onSuccess(selectedCustomer);
      onClose();
    } catch {
      // Error handled in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* ENCABEZADO ESTILO LA LIBRETA DEL FIADO */}
        <div className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#D92626]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#D92626] flex items-center justify-center text-white">
              <NotebookIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight">
                Cargar Venta a La Libreta (Fiado)
              </h3>
              <p className="text-xs text-blue-200">Selecciona el cliente por su apodo</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-blue-200 hover:text-white transition p-1 rounded-lg hover:bg-blue-800/50 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENIDO DEL FORMULARIO */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* RESUMEN DE LA COMPRA */}
          <div className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E2DCD2] flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
              Total de la Compra a Cargar:
            </span>
            <span className="text-2xl font-black text-[#1E3A8A]">
              RD$ {totalAmount.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
            </span>
          </div>

          {/* SELECTOR DE CLIENTE FIADO */}
          <div>
            <label className="block text-xs font-bold text-[#1E3A8A] uppercase mb-1.5">
              Cliente / Apodo en la Libreta *
            </label>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {customers.map((cust) => {
                const isSelected = cust.id === selectedCustomerId;
                const nuevoBalance = cust.balancePendiente + totalAmount;
                const excede = nuevoBalance > cust.limiteCredito && cust.limiteCredito > 0;

                return (
                  <div
                    key={cust.id}
                    onClick={() => setSelectedCustomerId(cust.id)}
                    className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-50 border-2 border-[#1E3A8A] shadow-sm'
                        : 'bg-white border-[#E2DCD2] hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-[#1E3A8A]">
                          "{cust.apodo || cust.nombre}"
                        </span>
                        {cust.nombre !== cust.apodo && (
                          <span className="text-xs text-slate-500 font-medium">
                            ({cust.nombre})
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Balance Actual: <span className="font-bold text-[#D92626]">RD$ {cust.balancePendiente.toLocaleString()}</span>
                        {cust.limiteCredito > 0 && ` / Max RD$ ${cust.limiteCredito.toLocaleString()}`}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {excede && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 flex items-center space-x-1">
                          <WarningIcon className="w-3 h-3 text-amber-600" />
                          <span>Supera límite</span>
                        </span>
                      )}
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white' : 'border-slate-300'
                      }`}>
                        {isSelected && <CheckIcon className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DETALLE DEL NUEVO BALANCE ESTIMADO */}
          {selectedCustomer && (
            <div className="bg-blue-900 text-white p-3.5 rounded-xl text-xs space-y-1">
              <div className="flex justify-between font-medium text-blue-200">
                <span>Nuevo Balance para "{selectedCustomer.apodo}":</span>
                <span className="font-bold text-amber-300">
                  RD$ {(selectedCustomer.balancePendiente + totalAmount).toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          )}

          {/* BOTONES DE ACCIÓN */}
          <div className="pt-3 flex items-center justify-end space-x-3 border-t border-[#F1ECE3]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting || !selectedCustomerId}
              className="bg-[#D92626] hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              <CheckIcon className="w-4 h-4" />
              <span>{submitting ? 'Cargando a Libreta...' : 'Confirmar Venta Fiada'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
