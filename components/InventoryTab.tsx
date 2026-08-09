'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchIcon, FilterIcon, PlusIcon, MinusIcon, InventoryIcon, TrashIcon } from './Icons';
import ColmadoLoader from './ColmadoLoader';
import AddProductModal from './AddProductModal';
import DeleteConfirmModal from './DeleteConfirmModal';
import { ProductoResponseDto } from '../types';

const CATEGORIES = [
  'Todas',
  'Refrescos',
  'Enlatados',
  'Arroz y Granos',
  'Lácteos',
  'Embutidos',
  'Otros'
];

export default function InventoryTab() {
  const {
    products,
    loading,
    updateProductStock,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter
  } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [productToDelete, setProductToDelete] = useState<ProductoResponseDto | null>(null);

  const handleStockChange = async (productId: number, currentStock: number, delta: number) => {
    const newStock = Math.max(0, currentStock + delta);
    setUpdatingId(productId);
    try {
      await updateProductStock(productId, newStock);
    } finally {
      setUpdatingId(null);
    }
  };

  const getStockBadgeStyle = (estadoCalculado: string, stockActual: number) => {
    if (estadoCalculado === 'Agotado' || stockActual === 0) {
      return {
        bg: 'bg-red-100 text-[#D92626] border-red-200',
        label: 'Agotado',
        dot: 'bg-[#D92626]'
      };
    }
    if (estadoCalculado === 'Stock Crítico' || estadoCalculado === 'Critico') {
      return {
        bg: 'bg-amber-100 text-amber-800 border-amber-200',
        label: 'Stock Crítico (≤ 15%)',
        dot: 'bg-amber-500 animate-pulse'
      };
    }
    return {
      bg: 'bg-emerald-100 text-[#16A34A] border-emerald-200',
      label: 'Estable',
      dot: 'bg-[#16A34A]'
    };
  };

  if (loading && products.length === 0) {
    return <ColmadoLoader />;
  }

  return (
    <div className="space-y-6">
      {/* BARRA SUPERIOR DE BÚSQUEDA Y FILTROS */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5E0D8] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* BUSCADOR */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <SearchIcon className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar producto por nombre o categoría..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-slate-400 hover:text-slate-600"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* BOTÓN NUEVO PRODUCTO RESPONSIVO */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-[#D92626] hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Agregar Producto</span>
        </button>
      </div>

      {/* FILTROS POR CATEGORÍA (CHIPS DE COLMADO) */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1 pl-1 pr-2 shrink-0">
          <FilterIcon className="w-3.5 h-3.5" />
          <span>Categorías:</span>
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = categoryFilter === cat;
          return (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#1E3A8A] text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-[#E2DCD2] hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* LISTADO / GRID DE PRODUCTOS */}
      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#CBD5E1] p-12 text-center my-8">
          <div className="w-16 h-16 bg-blue-50 text-[#1E3A8A] rounded-full flex items-center justify-center mx-auto mb-4">
            <InventoryIcon className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-[#1E3A8A] mb-1">No se encontraron productos</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
            {searchQuery || categoryFilter !== 'Todas'
              ? 'Intenta ajustar los criterios de búsqueda o limpia los filtros.'
              : 'Empieza registrando los productos de tu colmado en el inventario.'}
          </p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#D92626] hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition inline-flex items-center space-x-2 cursor-pointer"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Crear Primer Producto</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((product) => {
            const badge = getStockBadgeStyle(product.estadoCalculado, product.stockActual);
            const isUd = product.unidadMedida === 'ud' || product.unidadMedida === 'Unidad';

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-[#E2DCD2] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between relative group"
              >
                {/* BOTÓN DISCRETO DE ELIMINAR EN LA ESQUINA DE LA TARJETA */}
                <button
                  onClick={() => setProductToDelete(product)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-[#D92626] border border-transparent hover:border-red-200 transition opacity-80 group-hover:opacity-100 z-10 cursor-pointer"
                  title="Eliminar Producto"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>

                {/* PARTE SUPERIOR TARJETA */}
                <div>
                  {/* IMAGEN DEL PRODUCTO (SI EXISTE) */}
                  {product.imagenUrl ? (
                    <div className="w-full h-36 rounded-xl overflow-hidden mb-3 bg-[#FAF7F2] relative border border-[#E2DCD2]">
                      <img
                        src={product.imagenUrl}
                        alt={product.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                  ) : null}

                  <div className="flex items-start justify-between gap-2 mb-2 pr-6">
                    <span className="text-[11px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                      {product.categoria}
                    </span>

                    {/* BADGE DE UNIDAD DE MEDIDA (UD / LB) */}
                    <span
                      className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                        isUd ? 'badge-unit-ud' : 'badge-unit-lb'
                      }`}
                    >
                      {isUd ? 'ud' : 'lb'}
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-900 group-hover:text-[#1E3A8A] transition mb-1 line-clamp-2 pr-4">
                    {product.nombre}
                  </h4>

                  {/* PRECIO EN PESOS DOMINICANOS */}
                  <div className="text-2xl font-black text-[#1E3A8A] mb-3">
                    RD$ {product.precioVenta.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                  </div>
                </div>


                {/* ESTADO DE STOCK & CONTROLES + / - */}
                <div className="pt-3 border-t border-[#F1ECE3] space-y-3">
                  
                  {/* BADGE DE ESTADO CALCULADO POR STRATEGY */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">Estado Stock:</span>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md border flex items-center space-x-1.5 ${badge.bg}`}>
                      <span className={`w-2 h-2 rounded-full ${badge.dot}`} />
                      <span>{badge.label}</span>
                    </span>
                  </div>

                  {/* INDICADOR VISUAL Y DETALLE DE STOCK */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Stock Actual:</span>
                      <span className="font-extrabold text-slate-900">
                        {product.stockActual} {product.unidadMedida} / Max {product.stockMaximo}
                      </span>
                    </div>

                    {/* BARRA DE PROGRESO DE STOCK */}
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          product.stockActual === 0
                            ? 'bg-[#D92626]'
                            : product.stockActual <= (product.stockMaximo * 0.15)
                            ? 'bg-amber-500'
                            : 'bg-[#16A34A]'
                        }`}
                        style={{
                          width: `${Math.min(100, Math.max(5, (product.stockActual / product.stockMaximo) * 100))}%`
                        }}
                      />
                    </div>
                  </div>

                  {/* CONTROLES DIRECTOS DE AJUSTE RÁPIDO (+ Y -) */}
                  <div className="flex items-center justify-between bg-[#FAF7F2] p-2 rounded-xl border border-[#E2DCD2]">
                    <span className="text-xs font-bold text-slate-600 pl-1">Ajustar:</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleStockChange(product.id, product.stockActual, -1)}
                        disabled={product.stockActual <= 0 || updatingId === product.id}
                        className="w-8 h-8 rounded-lg bg-white border border-[#E2DCD2] text-[#D92626] hover:bg-red-50 font-bold flex items-center justify-center transition disabled:opacity-30 cursor-pointer shadow-xs active:scale-95"
                        title="Disminuir 1 unidad/libra"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>

                      <span className="text-sm font-extrabold text-[#1E3A8A] min-w-[28px] text-center">
                        {product.stockActual}
                      </span>

                      <button
                        onClick={() => handleStockChange(product.id, product.stockActual, 1)}
                        disabled={updatingId === product.id}
                        className="w-8 h-8 rounded-lg bg-white border border-[#E2DCD2] text-[#16A34A] hover:bg-emerald-50 font-bold flex items-center justify-center transition cursor-pointer shadow-xs active:scale-95"
                        title="Incrementar 1 unidad/libra"
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL PARA AGREGAR PRODUCTO */}
      <AddProductModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

      {/* MODAL PARA CONFIRMAR BORRADO DE PRODUCTO */}
      {productToDelete && (
        <DeleteConfirmModal
          product={productToDelete}
          isOpen={!!productToDelete}
          onClose={() => setProductToDelete(null)}
        />
      )}
    </div>
  );
}
