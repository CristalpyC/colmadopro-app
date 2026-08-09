'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CloseIcon, PlusIcon } from './Icons';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddProductModal({ isOpen, onClose }: AddProductModalProps) {
  const { addProduct } = useApp();

  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('Refrescos');
  const [stockActual, setStockActual] = useState('10');
  const [stockMaximo, setStockMaximo] = useState('50');
  const [unidadMedida, setUnidadMedida] = useState<'ud' | 'lb'>('ud');
  const [precioVenta, setPrecioVenta] = useState('50');
  const [imagenUrl, setImagenUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    setSubmitting(true);
    try {
      await addProduct({
        nombre: nombre.trim(),
        categoria,
        stockActual: parseFloat(stockActual) || 0,
        stockMaximo: parseFloat(stockMaximo) || 1,
        unidadMedida,
        precioVenta: parseFloat(precioVenta) || 0,
        imagenUrl: imagenUrl.trim() || undefined
      });

      // Limpiar formulario y cerrar
      setNombre('');
      setStockActual('10');
      setStockMaximo('50');
      setPrecioVenta('50');
      setImagenUrl('');
      onClose();

    } catch {
      // Error handled in AppContext
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-[#E5E0D8] overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* ENCABEZADO MODAL COLMADO CHIC */}
        <div className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#D92626]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#D92626] flex items-center justify-center font-black text-sm">
              +
            </div>
            <h3 className="text-lg font-extrabold tracking-tight">
              Registrar Nuevo Producto
            </h3>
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
              Nombre del Producto *
            </label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Arroz Selecto, Refresco Rojo 2L, Queso Danés..."
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              URL de Imagen del Producto (Opcional)
            </label>
            <input
              type="url"
              value={imagenUrl}
              onChange={(e) => setImagenUrl(e.target.value)}
              placeholder="https://ejemplo.com/imagen.jpg"
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Categoría *
              </label>
              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
              >
                <option value="Refrescos">Refrescos</option>
                <option value="Enlatados">Enlatados</option>
                <option value="Arroz y Granos">Arroz y Granos</option>
                <option value="Lácteos">Lácteos</option>
                <option value="Embutidos">Embutidos</option>
                <option value="Otros">Otros</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Unidad de Medida *
              </label>
              <select
                value={unidadMedida}
                onChange={(e) => setUnidadMedida(e.target.value as 'ud' | 'lb')}
                className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition font-bold"
              >
                <option value="ud">Unidad (ud)</option>
                <option value="lb">Granel / Libra (lb)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Stock Inicial
              </label>
              <input
                type="number"
                step="any"
                min="0"
                required
                value={stockActual}
                onChange={(e) => setStockActual(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-bold focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Stock Máximo
              </label>
              <input
                type="number"
                step="any"
                min="0.1"
                required
                value={stockMaximo}
                onChange={(e) => setStockMaximo(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-bold focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Precio (RD$) *
              </label>
              <input
                type="number"
                step="any"
                min="0.01"
                required
                value={precioVenta}
                onChange={(e) => setPrecioVenta(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-black text-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
              />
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
              disabled={submitting}
              className="bg-[#D92626] hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
            >
              <PlusIcon className="w-4 h-4" />
              <span>{submitting ? 'Guardando...' : 'Guardar Producto'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
