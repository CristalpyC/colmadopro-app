'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductoResponseDto } from '../types';
import { WarningIcon, CloseIcon } from './Icons';

interface DeleteConfirmModalProps {
  product: ProductoResponseDto;
  isOpen: boolean;
  onClose: () => void;
}

export default function DeleteConfirmModal({
  product,
  isOpen,
  onClose
}: DeleteConfirmModalProps) {
  const { deleteProduct } = useApp();
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleConfirmDelete = async () => {
    setSubmitting(true);
    try {
      await deleteProduct(product.id);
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
        
        {/* ENCABEZADO ALERTA ROJO CERVECERO */}
        <div className="bg-[#D92626] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-white">
              <WarningIcon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-black tracking-tight">
              Confirmar Borrado
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENIDO DEL MENSAJE */}
        <div className="p-6 space-y-4">
          <div className="bg-red-50 p-4 rounded-xl border border-red-100 space-y-1 text-center">
            <p className="text-sm text-slate-700 font-medium">
              ¿Estás seguro de que deseas eliminar este producto del inventario?
            </p>
            <div className="text-base font-black text-[#D92626] pt-1">
              "{product.nombre}"
            </div>
            <p className="text-xs text-slate-500 font-sans mt-2">
              Categoría: <strong className="text-slate-700">{product.categoria}</strong> • Stock actual: <strong className="text-slate-700">{product.stockActual} {product.unidadMedida}</strong>
            </p>
          </div>

          <p className="text-xs text-slate-500 text-center">
            Esta acción eliminará el producto del sistema de forma permanente.
          </p>

          {/* BOTONES DE ACCIÓN */}
          <div className="pt-2 flex items-center justify-end space-x-3 border-t border-[#F1ECE3]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              disabled={submitting}
              className="bg-[#D92626] hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center space-x-2 disabled:opacity-50 cursor-pointer active:scale-95"
            >
              <span>{submitting ? 'Eliminando...' : 'Sí, Eliminar'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
