'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ProductoResponseDto, ClienteResponseDto, CartItem } from '../types';
import { SearchIcon, FilterIcon, PlusIcon, MinusIcon, DollarIcon, NotebookIcon, CloseIcon, CheckIcon, StoreIcon } from './Icons';
import FiadoCheckoutModal from './FiadoCheckoutModal';
import ReceiptModal from './ReceiptModal';

const CATEGORIES = [
  'Todas',
  'Refrescos',
  'Enlatados',
  'Arroz y Granos',
  'Lácteos',
  'Embutidos',
  'Otros'
];

export default function PosTab() {
  const {
    products,
    cart,
    applyItbis,
    setApplyItbis,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    processCashSale,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    dailySalesTotal,
    totalPendingDebt
  } = useApp();


  const [isFiadoModalOpen, setIsFiadoModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [completedSaleData, setCompletedSaleData] = useState<{
    items: CartItem[];
    subtotal: number;
    itbis: number;
    total: number;
    paymentMethod: 'Efectivo/Transferencia' | 'Fiado';
    customer?: ClienteResponseDto | null;
  } | null>(null);

  const [processingCash, setProcessingCash] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddToCart = (product: ProductoResponseDto) => {
    addToCart(product);
    setToastMessage(`¡"${product.nombre}" agregado a la caja!`);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Cálculos del Carrito

  const subtotal = cart.reduce((sum, item) => sum + (item.product.precioVenta * item.quantity), 0);
  const itbis = applyItbis ? subtotal * 0.18 : 0;
  const total = subtotal + itbis;

  // Manejador Venta Efectivo
  const handleCashCheckout = async () => {
    if (cart.length === 0) return;
    setProcessingCash(true);
    try {
      const itemsToReceipt = [...cart];
      const sub = subtotal;
      const tax = itbis;
      const tot = total;

      await processCashSale(itemsToReceipt);

      setCompletedSaleData({
        items: itemsToReceipt,
        subtotal: sub,
        itbis: tax,
        total: tot,
        paymentMethod: 'Efectivo/Transferencia'
      });
      setIsReceiptModalOpen(true);
    } catch {
      // Handled in context
    } finally {
      setProcessingCash(false);
    }
  };

  // Manejador Venta Fiada exitosa
  const handleFiadoSuccess = (customer: ClienteResponseDto) => {
    const itemsToReceipt = [...cart];
    const sub = subtotal;
    const tax = itbis;
    const tot = total;

    setCompletedSaleData({
      items: itemsToReceipt,
      subtotal: sub,
      itbis: tax,
      total: tot,
      paymentMethod: 'Fiado',
      customer
    });
    setIsReceiptModalOpen(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative">
      
      {/* NOTIFICACIÓN FLOTANTE AL AGREGAR AL CARRITO */}
      {toastMessage && (
        <div className="fixed top-24 right-8 bg-[#16A34A] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xl flex items-center space-x-2 animate-bounce z-50">
          <CheckIcon className="w-4 h-4 text-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* SECCIÓN IZQUIERDA: CATÁLOGO RÁPIDO DE PRODUCTOS (COLUMNA DE 7 O 8) */}
      <div className="lg:col-span-7 xl:col-span-8 space-[#E5E0D8] space-y-5">
        
        {/* TARJETA DE MÉTRICAS RÁPIDAS DE CAJA Y LIBRETA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-[#1E3A8A] text-white p-3.5 rounded-2xl shadow-sm border-l-4 border-[#16A34A] flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-blue-200 block">Ventas de Hoy en Caja</span>
              <span className="text-lg font-black text-emerald-300">
                RD$ {dailySalesTotal.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300 font-bold text-xs">
              RD$
            </div>
          </div>

          <div className="bg-[#1E3A8A] text-white p-3.5 rounded-2xl shadow-sm border-l-4 border-[#D92626] flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-blue-200 block">Total Fiado (Por Cobrar)</span>
              <span className="text-lg font-black text-amber-300">
                RD$ {totalPendingDebt.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-amber-300 font-bold text-xs">
              📖
            </div>
          </div>
        </div>

        {/* BARRA DE BÚSQUEDA RÁPIDA EN CAJA */}

        <div className="bg-white p-4 rounded-2xl border border-[#E5E0D8] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <SearchIcon className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar producto para agregar a la caja..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#E2DCD2] rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#1E3A8A] focus:bg-white transition"
            />
          </div>

          <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 bg-[#FAF7F2] px-3 py-2 rounded-xl border border-[#E2DCD2]">
            <StoreIcon className="w-4 h-4 text-[#1E3A8A]" />
            <span>{products.length} Productos</span>
          </div>
        </div>

        {/* CHIPS DE CATEGORÍAS */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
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

        {/* GRID DE SELECCIÓN TÁCTIL DE PRODUCTOS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {products.map((product) => {
            const inCart = cart.find(item => item.product.id === product.id);
            const isAgotado = product.stockActual <= 0;
            const isUd = product.unidadMedida === 'ud' || product.unidadMedida === 'Unidad';

            return (
              <div
                key={product.id}
                onClick={() => !isAgotado && handleAddToCart(product)}
                className={`bg-white rounded-2xl border p-4 shadow-xs transition flex flex-col justify-between relative group cursor-pointer ${
                  isAgotado
                    ? 'opacity-50 border-slate-200 cursor-not-allowed'
                    : inCart
                    ? 'border-2 border-[#1E3A8A] bg-blue-50/30 shadow-md'
                    : 'border-[#E2DCD2] hover:border-[#1E3A8A] hover:shadow-md'
                }`}
              >

                {/* CANTIDAD EN CARRITO BADGE */}
                {inCart && (
                  <div className="absolute -top-2 -right-2 bg-[#D92626] text-white text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-bounce z-10">
                    {inCart.quantity}
                  </div>
                )}

                {/* IMAGEN DEL PRODUCTO (SI EXISTE) */}
                {product.imagenUrl ? (
                  <div className="w-full h-32 rounded-xl overflow-hidden mb-3 bg-[#FAF7F2] relative border border-[#E2DCD2]">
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

                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {product.categoria}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      isUd ? 'badge-unit-ud' : 'badge-unit-lb'
                    }`}>
                      {isUd ? 'ud' : 'lb'}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#1E3A8A] transition line-clamp-1 mb-1">
                    {product.nombre}
                  </h4>

                  <div className="text-xl font-black text-[#1E3A8A] mb-2">
                    RD$ {product.precioVenta.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                  </div>
                </div>


                <div className="pt-2 border-t border-[#F1ECE3] flex items-center justify-between text-xs">
                  <span className={`font-bold ${isAgotado ? 'text-[#D92626]' : 'text-slate-500'}`}>
                    {isAgotado ? 'Agotado' : `Stock: ${product.stockActual} ${product.unidadMedida}`}
                  </span>

                  <button
                    disabled={isAgotado}
                    className={`px-3 py-1 rounded-lg font-extrabold text-xs flex items-center space-x-1 transition cursor-pointer ${
                      isAgotado
                        ? 'bg-slate-200 text-slate-400'
                        : 'bg-[#16A34A] hover:bg-emerald-700 text-white shadow-xs active:scale-95'
                    }`}
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECCIÓN DERECHA: BARRA LATERAL DEL CARRITO / LA CAJA DEL COLMADO */}
      <div className="lg:col-span-5 xl:col-span-4 sticky top-6">
        <div className="bg-white rounded-2xl border-2 border-[#1E3A8A] shadow-xl overflow-hidden flex flex-col min-h-[550px]">
          
          {/* ENCABEZADO DE LA CAJA */}
          <div className="bg-[#1E3A8A] text-white p-4 flex items-center justify-between border-b-4 border-[#D92626]">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#D92626] text-white flex items-center justify-center font-black">
                🛒
              </div>
              <div>
                <h3 className="text-base font-black tracking-tight">Caja de Venta</h3>
                <p className="text-xs text-blue-200">{cart.length} productos seleccionados</p>
              </div>
            </div>

            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-red-200 hover:text-white underline font-medium cursor-pointer"
              >
                Vaciar
              </button>
            )}
          </div>

          {/* LISTADO DE ITEMS EN CARRITO */}
          <div className="p-4 flex-1 overflow-y-auto max-h-[340px] space-y-3 mascota-notebook-pattern">
            {cart.length === 0 ? (
              <div className="py-16 text-center text-slate-400 space-y-2">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-[#1E3A8A] flex items-center justify-center mx-auto mb-2">
                  🛒
                </div>
                <p className="text-sm font-bold text-slate-600">El carrito está vacío</p>
                <p className="text-xs text-slate-400 max-w-[200px] mx-auto">
                  Selecciona productos del inventario a la izquierda para armar la venta.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white p-3 rounded-xl border border-[#E2DCD2] shadow-xs flex items-center justify-between gap-2"
                >
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-extrabold text-slate-900 truncate">
                      {item.product.nombre}
                    </h5>
                    <div className="text-xs text-slate-500 font-medium">
                      RD$ {item.product.precioVenta.toFixed(2)} x {item.quantity} = {' '}
                      <span className="font-extrabold text-[#1E3A8A]">
                        RD$ {(item.product.precioVenta * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* CONTROLES DE CANTIDAD + / - */}
                  <div className="flex items-center space-x-1.5 bg-[#FAF7F2] p-1 rounded-lg border border-[#E2DCD2] shrink-0">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="w-6 h-6 rounded bg-white text-[#D92626] font-bold flex items-center justify-center border border-[#E2DCD2] cursor-pointer hover:bg-red-50"
                    >
                      -
                    </button>
                    <span className="text-xs font-black min-w-[20px] text-center text-[#1E3A8A]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-white text-[#16A34A] font-bold flex items-center justify-center border border-[#E2DCD2] cursor-pointer hover:bg-emerald-50"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-slate-400 hover:text-[#D92626] p-1 cursor-pointer"
                    title="Quitar producto"
                  >
                    <CloseIcon className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* TOTALES Y PANEL DE COBRO */}
          <div className="p-4 bg-[#FAF7F2] border-t-2 border-[#E2DCD2] space-y-3">
            
            {/* TOGGLE DE ITBIS (18%) */}
            <div className="flex items-center justify-between text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-[#E2DCD2]">
              <span className="font-bold flex items-center space-x-1.5">
                <span>Aplicar ITBIS (18%)</span>
              </span>
              <button
                type="button"
                onClick={() => setApplyItbis(!applyItbis)}
                className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                  applyItbis ? 'bg-[#16A34A]' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                    applyItbis ? 'transform translate-x-5' : 'transform translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* CÁLCULO SUBTOTAL, ITBIS Y TOTAL */}
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal:</span>
                <span className="font-semibold">RD$ {subtotal.toLocaleString('es-DO', { minimumFractionDigits: 2 })}</span>
              </div>
              {applyItbis && (
                <div className="flex justify-between text-slate-600">
                  <span>ITBIS (18%):</span>
                  <span className="font-semibold text-slate-700">RD$ {itbis.toLocaleString('es-DO', { minimumFractionDigits: 2 })}</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-black text-[#1E3A8A] pt-2 border-t border-[#E5E0D8]">
                <span>TOTAL A COBRAR:</span>
                <span className="text-[#1E3A8A]">
                  RD$ {total.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* BOTONES DE FINALIZAR VENTA */}
            <div className="space-y-2 pt-2">
              
              {/* OPCIÓN A: PAGO EN EFECTIVO / TRANSFERENCIA */}
              <button
                onClick={handleCashCheckout}
                disabled={cart.length === 0 || processingCash}
                className="w-full bg-[#16A34A] hover:bg-emerald-700 text-white py-3 rounded-xl font-black text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-40 cursor-pointer active:scale-98"
              >
                <DollarIcon className="w-5 h-5 text-white" />
                <span>{processingCash ? 'Procesando Venta...' : 'Pago en Efectivo / Transferencia'}</span>
              </button>

              {/* OPCIÓN B: CARGAR A LIBRETA (FIADO) */}
              <button
                onClick={() => setIsFiadoModalOpen(true)}
                disabled={cart.length === 0}
                className="w-full bg-[#D92626] hover:bg-red-700 text-white py-3 rounded-xl font-black text-sm shadow-md transition flex items-center justify-center space-x-2 disabled:opacity-40 cursor-pointer active:scale-98"
              >
                <NotebookIcon className="w-5 h-5 text-white" />
                <span>Cargar a Libreta (Fiado)</span>
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* MODAL DE CHECKOUT FIADO */}
      <FiadoCheckoutModal
        isOpen={isFiadoModalOpen}
        onClose={() => setIsFiadoModalOpen(false)}
        totalAmount={total}
        onSuccess={handleFiadoSuccess}
      />

      {/* MODAL DE RECEIPT / FACTURA DE VENTA */}
      {completedSaleData && (
        <ReceiptModal
          isOpen={isReceiptModalOpen}
          onClose={() => {
            setIsReceiptModalOpen(false);
            setCompletedSaleData(null);
          }}
          items={completedSaleData.items}
          subtotal={completedSaleData.subtotal}
          itbis={completedSaleData.itbis}
          total={completedSaleData.total}
          paymentMethod={completedSaleData.paymentMethod}
          customer={completedSaleData.customer}
        />
      )}

    </div>
  );
}
