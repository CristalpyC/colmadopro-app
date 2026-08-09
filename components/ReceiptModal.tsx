'use client';

import React from 'react';
import { CartItem, ClienteResponseDto } from '../types';
import { CloseIcon, CheckIcon, StoreIcon } from './Icons';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  itbis: number;
  total: number;
  paymentMethod: 'Efectivo/Transferencia' | 'Fiado';
  customer?: ClienteResponseDto | null;
}

export default function ReceiptModal({
  isOpen,
  onClose,
  items,
  subtotal,
  itbis,
  total,
  paymentMethod,
  customer
}: ReceiptModalProps) {
  if (!isOpen) return null;

  const receiptNumber = `COMP-${Math.floor(100000 + Math.random() * 900000)}`;
  const dateStr = new Date().toLocaleString('es-DO', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* ENCABEZADO EXITOSO */}
        <div className="bg-[#16A34A] text-white px-6 py-4 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
          
          <div className="w-12 h-12 bg-white text-[#16A34A] rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
            <CheckIcon className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-black tracking-tight">¡Venta Procesada con Éxito!</h3>
          <p className="text-xs text-emerald-100 font-medium">Ticket de Compra • colmadoPro</p>
        </div>

        {/* TICKET ESTILO COLMADO DOMINICANO */}
        <div className="p-6 bg-[#FAF7F2] font-mono text-xs text-slate-800 space-y-4">
          <div className="text-center pb-3 border-b border-dashed border-slate-300">
            <div className="font-extrabold text-base text-[#1E3A8A] font-sans">
              COLMADO PRO
            </div>
            <div className="text-[11px] text-slate-500 font-sans">
              República Dominicana
            </div>
            <div className="mt-1 text-[10px] text-slate-400">
              No. Ticket: {receiptNumber} • {dateStr}
            </div>
          </div>

          {/* DETALLE DE CLIENTE / FORMA DE PAGO */}
          <div className="bg-white p-3 rounded-lg border border-[#E2DCD2] space-y-1 font-sans">
            <div className="flex justify-between">
              <span className="text-slate-500">Método de Pago:</span>
              <span className="font-bold text-[#1E3A8A]">{paymentMethod}</span>
            </div>
            {customer && (
              <div className="flex justify-between border-t border-slate-100 pt-1 mt-1">
                <span className="text-slate-500">Cliente Fiado:</span>
                <span className="font-black text-[#D92626]">"{customer.apodo}"</span>
              </div>
            )}
          </div>

          {/* LISTA DE ARTÍCULOS */}
          <div className="space-y-2">
            <div className="flex justify-between font-bold text-slate-500 border-b border-slate-200 pb-1">
              <span>Cant. / Producto</span>
              <span>Total</span>
            </div>

            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between items-start">
                <div className="flex-1 pr-2">
                  <div className="font-bold">{item.quantity}x {item.product.nombre}</div>
                  <div className="text-[10px] text-slate-500">
                    @ RD$ {item.product.precioVenta.toFixed(2)} /{item.product.unidadMedida}
                  </div>
                </div>
                <div className="font-bold text-slate-900">
                  RD$ {(item.quantity * item.product.precioVenta).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* TOTALES Y FISCAL */}
          <div className="pt-3 border-t border-dashed border-slate-300 space-y-1">
            <div className="flex justify-between text-slate-600 font-sans">
              <span>Subtotal:</span>
              <span>RD$ {subtotal.toFixed(2)}</span>
            </div>

            {itbis > 0 && (
              <div className="flex justify-between text-slate-600 font-sans">
                <span>ITBIS (18%):</span>
                <span>RD$ {itbis.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-base font-black text-[#1E3A8A] font-sans pt-1 border-t border-slate-300">
              <span>TOTAL PAGADO:</span>
              <span>RD$ {total.toLocaleString('es-DO', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div className="text-center text-[10px] text-slate-400 font-sans pt-2">
            ¡Gracias por su compra en colmadoPro!
          </div>
        </div>

        {/* ACCIONES DEL MODAL */}
        <div className="p-4 bg-white flex items-center justify-between border-t border-[#E5E0D8]">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
          >
            🖨️ Imprimir Ticket
          </button>
          <button
            onClick={onClose}
            className="bg-[#1E3A8A] hover:bg-blue-900 text-white px-5 py-2 rounded-xl font-bold text-xs shadow-md transition cursor-pointer"
          >
            Nueva Venta
          </button>
        </div>
      </div>
    </div>
  );
}
