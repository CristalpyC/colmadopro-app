'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InventoryIcon, CustomersIcon, PlusIcon, UserPlusIcon, RefreshIcon, StoreIcon, LogoutIcon } from './Icons';
import AddProductModal from './AddProductModal';
import AddCustomerModal from './AddCustomerModal';

export default function Layout({ children }: { children: React.ReactNode }) {
  const {
    activeTab,
    setActiveTab,
    cart,
    clearCart,
    setSearchQuery,
    setCategoryFilter,
    refreshData,
    loading,
    userSession,
    logout
  } = useApp();


  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      {/* --- ENCABEZADO PRINCIPAL DE IMPACTO (AZUL BANDERA / LETRERO DOMINICANO) --- */}
      <header className="bg-[#1E3A8A] text-white shadow-lg border-b-4 border-[#D92626] relative overflow-hidden">
        {/* Adorno superior sutil estilo letrero de colmado */}
        <div className="h-1.5 bg-gradient-to-r from-[#D92626] via-[#F59E0B] to-[#16A34A]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* BRANDING Y TÍTULO */}
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#D92626] text-white flex items-center justify-center font-extrabold text-2xl shadow-md border border-white/20">
                cP
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-sm">
                    colmado<span className="text-[#F59E0B]">Pro</span>
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-blue-100/90 font-medium">
                  Gestión Inteligente de Inventario y Fiados Dominicanos
                </p>
              </div>
            </div>

            {/* USUARIO ACTIVO Y BOTONES DE ACCIÓN */}
            <div className="flex items-center flex-wrap gap-3">
              
              {/* BADGE DE USUARIO ACTIVO */}
              <div className="flex items-center space-x-2.5 bg-blue-950/70 border border-blue-400/30 px-3.5 py-1.5 rounded-xl text-xs">
                <div className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse" />
                <div className="text-left">
                  <span className="font-bold text-white block">
                    {userSession?.name || 'Colmado La Unión'}
                  </span>
                  <span className="text-[10px] text-amber-300 font-semibold block">
                    {userSession?.role || 'Administrador'}
                  </span>
                </div>
                <button
                  onClick={logout}
                  title="Cerrar Sesión"
                  className="ml-2 p-1.5 rounded-lg bg-white/10 hover:bg-red-600/80 text-blue-100 hover:text-white transition cursor-pointer"
                >
                  <LogoutIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Botones de Acción Global */}
              {activeTab === 'pos' && (
                <button
                  onClick={() => {
                    clearCart();
                    setSearchQuery('');
                    setCategoryFilter('Todas');
                    setActiveTab('pos');
                  }}
                  className="bg-[#16A34A] hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md transition hover:scale-[1.02] flex items-center space-x-1.5 active:scale-95 cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Nueva Venta</span>
                </button>
              )}

              {activeTab === 'inventario' && (
                <button
                  onClick={() => setIsAddProductOpen(true)}
                  className="bg-[#D92626] hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md transition hover:scale-[1.02] flex items-center space-x-1.5 active:scale-95 cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Nuevo Producto</span>
                </button>
              )}



              {activeTab === 'clientes' && (
                <button
                  onClick={() => setIsAddCustomerOpen(true)}
                  className="bg-[#16A34A] hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-md transition hover:scale-[1.02] flex items-center space-x-1.5 active:scale-95 cursor-pointer"
                >
                  <UserPlusIcon className="w-4 h-4" />
                  <span>Nuevo Cliente Fiado</span>
                </button>
              )}

              {/* Botón Refrescar */}
              <button
                onClick={refreshData}
                disabled={loading}
                title="Sincronizar datos"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition disabled:opacity-50 cursor-pointer"
              >
                <RefreshIcon className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* BARRA DE NAVEGACIÓN PESTAÑAS */}
          <div className="flex items-center space-x-2 mt-6 border-b border-blue-800/60 pb-0 overflow-x-auto scrollbar-none">
            
            {/* PESTAÑA 1: CAJA / NUEVA VENTA */}
            <button
              onClick={() => setActiveTab('pos')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-t-xl font-bold text-sm transition-all cursor-pointer relative shrink-0 ${
                activeTab === 'pos'
                  ? 'bg-[#FAF7F2] text-[#1E3A8A] border-t-2 border-[#D92626] shadow-md'
                  : 'text-blue-200 hover:text-white hover:bg-blue-800/40'
              }`}
            >
              <StoreIcon className="w-4 h-4" />
              <span>Caja / Nueva Venta</span>
              {cartCount > 0 && (
                <span className="bg-[#D92626] text-white text-[10px] font-black px-1.5 py-0.5 rounded-full animate-pulse ml-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* PESTAÑA 2: INVENTARIO */}
            <button
              onClick={() => setActiveTab('inventario')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-t-xl font-bold text-sm transition-all cursor-pointer shrink-0 ${
                activeTab === 'inventario'
                  ? 'bg-[#FAF7F2] text-[#1E3A8A] border-t-2 border-[#D92626] shadow-md'
                  : 'text-blue-200 hover:text-white hover:bg-blue-800/40'
              }`}
            >
              <InventoryIcon className="w-4 h-4" />
              <span>Inventario y Stock</span>
            </button>

            {/* PESTAÑA 3: LA LIBRETA DEL FIADO */}
            <button
              onClick={() => setActiveTab('clientes')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-t-xl font-bold text-sm transition-all cursor-pointer shrink-0 ${
                activeTab === 'clientes'
                  ? 'bg-[#FAF7F2] text-[#1E3A8A] border-t-2 border-[#D92626] shadow-md'
                  : 'text-blue-200 hover:text-white hover:bg-blue-800/40'
              }`}
            >
              <CustomersIcon className="w-4 h-4" />
              <span>Cuentas por Cobrar (La Libreta)</span>
            </button>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* PIE DE PÁGINA COLMADO CHIC */}
      <footer className="bg-white border-t border-[#E5E0D8] py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-semibold text-slate-700">
            Desarrollado para Colmados Dominicanos por <span className="font-extrabold text-[#1E3A8A]">Cristal Tavárez Novas</span>
          </p>
          <div className="flex items-center space-x-2 text-slate-400">
            <span>© {new Date().getFullYear()} <strong className="text-[#1E3A8A]">colmadoPro</strong></span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <AddProductModal isOpen={isAddProductOpen} onClose={() => setIsAddProductOpen(false)} />
      <AddCustomerModal isOpen={isAddCustomerOpen} onClose={() => setIsAddCustomerOpen(false)} />
    </div>
  );
}
