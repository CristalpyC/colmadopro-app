'use client';

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SearchIcon, PhoneIcon, DollarIcon, UserPlusIcon, NotebookIcon, CheckIcon } from './Icons';
import ColmadoLoader from './ColmadoLoader';
import RegisterAbonoModal from './RegisterAbonoModal';
import AddCustomerModal from './AddCustomerModal';
import { ClienteResponseDto } from '../types';

export default function CustomersTab() {
  const {
    customers,
    loading,
    searchQuery,
    setSearchQuery,
    dailySalesTotal
  } = useApp();


  const [selectedCustomerForAbono, setSelectedCustomerForAbono] = useState<ClienteResponseDto | null>(null);
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);

  const getRiskBadge = (estadoRiesgo: string, porcentaje: number) => {
    if (estadoRiesgo === 'Excedido' || porcentaje >= 100) {
      return {
        bg: 'bg-red-100 text-[#D92626] border-red-200',
        label: 'Crédito Excedido',
        bar: 'bg-[#D92626]'
      };
    }
    if (estadoRiesgo === 'Alerta' || porcentaje >= 75) {
      return {
        bg: 'bg-amber-100 text-amber-800 border-amber-200',
        label: 'En Alerta (>75%)',
        bar: 'bg-amber-500'
      };
    }
    return {
      bg: 'bg-emerald-100 text-[#16A34A] border-emerald-200',
      label: 'Normal',
      bar: 'bg-[#16A34A]'
    };
  };

  if (loading && customers.length === 0) {
    return <ColmadoLoader />;
  }

  // Métricas rápidas de cuentas por cobrar
  const totalPorCobrar = customers.reduce((sum, c) => sum + (c.balancePendiente || 0), 0);
  const clientesConDeuda = customers.filter(c => c.balancePendiente > 0).length;

  return (
    <div className="space-y-6">
      {/* TARJETA DE RESUMEN FINANCIERO - LA LIBRETA DEL COLMADO */}
      <div className="bg-gradient-to-r from-[#1E3A8A] via-blue-900 to-[#1E3A8A] text-white rounded-2xl p-6 shadow-md border-b-4 border-[#D92626] relative overflow-hidden">
        <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-10 pointer-events-none">
          <NotebookIcon className="w-64 h-64 text-white" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-amber-300 font-extrabold text-xs uppercase tracking-wider mb-1">
              <NotebookIcon className="w-4 h-4" />
              <span>Resumen de La Libreta de Fiados</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Cuentas por Cobrar
            </h2>
            <p className="text-blue-200 text-sm mt-0.5">
              Control en tiempo real de deudas, abonos y límites de crédito por cliente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15">
            <div>
              <span className="text-xs text-blue-200 block font-medium">Total Fiado (Por Cobrar):</span>
              <span className="text-2xl sm:text-3xl font-black text-amber-300">
                RD$ {totalPorCobrar.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="h-10 w-px bg-white/20 hidden sm:block" />
            <div>
              <span className="text-xs text-blue-200 block font-medium">Ventas de hoy (Caja):</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-300">
                RD$ {dailySalesTotal.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="h-10 w-px bg-white/20 hidden sm:block" />
            <div>
              <span className="text-xs text-blue-200 block font-medium">Clientes Deudores:</span>
              <span className="text-xl font-bold text-white">
                {clientesConDeuda} <span className="text-xs font-normal text-blue-200">de {customers.length}</span>
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* BARRA SUPERIOR DE BÚSQUEDA Y BOTÓN NUEVO CLIENTE */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5E0D8] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        
        {/* BUSCADOR POR APODO O NOMBRE */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <SearchIcon className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por apodo (ej. 'El Primo') o nombre..."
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

        <button
          onClick={() => setIsAddCustomerOpen(true)}
          className="bg-[#16A34A] hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
        >
          <UserPlusIcon className="w-4 h-4" />
          <span>Registrar Cliente Fiado</span>
        </button>
      </div>

      {/* GRID DE CLIENTES - "LA MASCOTA DIGITAL" */}
      {customers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-[#CBD5E1] p-12 text-center my-8">
          <div className="w-16 h-16 bg-amber-50 text-[#1E3A8A] rounded-full flex items-center justify-center mx-auto mb-4">
            <NotebookIcon className="w-8 h-8 text-[#1E3A8A]" />
          </div>
          <h3 className="text-lg font-bold text-[#1E3A8A] mb-1">No hay clientes fiados registrados</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
            {searchQuery
              ? `No se encontraron resultados para "${searchQuery}".`
              : 'Empieza agregando clientes a la libreta de fiados para llevar el control de abonos.'}
          </p>
          <button
            onClick={() => setIsAddCustomerOpen(true)}
            className="bg-[#16A34A] hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition inline-flex items-center space-x-2 cursor-pointer"
          >
            <UserPlusIcon className="w-4 h-4" />
            <span>Crear Cliente en la Libreta</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer) => {
            const risk = getRiskBadge(customer.estadoRiesgo, customer.porcentajeUsoCredito);

            return (
              <div
                key={customer.id}
                className="mascota-card flex flex-col justify-between"
              >
                {/* CABECERA ESTILO CORTE DE LIBRETA DE APUNTES */}
                <div className="mascota-card-header px-5 py-3.5">
                  <div className="mascota-spiral-top" />
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                      Libreta #00{customer.id}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${risk.bg}`}>
                      {risk.label}
                    </span>
                  </div>
                </div>

                {/* CUERPO CON LÍNEAS DE LIBRETA RAYADA */}
                <div className="p-5 mascota-notebook-pattern mascota-red-margin space-y-4 flex-1">
                  
                  {/* APODO EN GRANDE (EL IDENTIFICADOR PRINCIPAL CULTURAL) */}
                  <div>
                    <h3 className="text-2xl font-black text-[#1E3A8A] tracking-tight mb-0.5">
                      "{customer.apodo || customer.nombre}"
                    </h3>
                    <p className="text-xs font-semibold text-slate-600 flex items-center space-x-2">
                      <span>{customer.nombre}</span>
                      {customer.telefono && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="inline-flex items-center text-slate-500 font-mono">
                            <PhoneIcon className="w-3 h-3 mr-1 text-slate-400" />
                            {customer.telefono}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  {/* CAJA DE BALANCE PENDIENTE DE COBRO */}
                  <div className="bg-[#FAF7F2] rounded-xl p-3.5 border border-[#E2DCD2] flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-slate-500 block uppercase tracking-wide">
                        Deuda / Balance Pendiente:
                      </span>
                      <span className="text-2xl font-black text-[#D92626]">
                        RD$ {customer.balancePendiente.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedCustomerForAbono(customer)}
                      className="bg-[#16A34A] hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl font-bold text-xs shadow-sm transition flex items-center space-x-1 cursor-pointer active:scale-95 shrink-0"
                    >
                      <DollarIcon className="w-4 h-4" />
                      <span>Registrar Abono</span>
                    </button>
                  </div>

                  {/* BARRA DE LÍMITE DE CRÉDITO */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>Uso de Crédito:</span>
                      <span className="text-slate-900 font-mono">
                        {customer.porcentajeUsoCredito.toFixed(1)}% (Max RD$ {customer.limiteCredito.toLocaleString()})
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${risk.bar}`}
                        style={{ width: `${Math.min(100, Math.max(2, customer.porcentajeUsoCredito))}%` }}
                      />
                    </div>
                  </div>

                  {/* HISTORIAL RECIENTE DE ABONOS */}
                  {customer.historialAbonos && customer.historialAbonos.length > 0 && (
                    <div className="pt-2 border-t border-[#E5E0D8]">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                        Últimos Abonos:
                      </span>
                      <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                        {customer.historialAbonos.slice(-2).reverse().map((abono) => (
                          <div
                            key={abono.id}
                            className="text-xs bg-emerald-50 text-emerald-900 px-2.5 py-1 rounded-md border border-emerald-100 flex items-center justify-between font-medium"
                          >
                            <span className="flex items-center text-[#16A34A] font-bold">
                              <CheckIcon className="w-3.5 h-3.5 mr-1" />
                              + RD$ {abono.montoAbonado.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                            </span>
                            <span className="text-[10px] text-emerald-700 font-mono">
                              {new Date(abono.fechaRegistro).toLocaleDateString('es-DO')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL DE REGISTRO DE ABONOS */}
      {selectedCustomerForAbono && (
        <RegisterAbonoModal
          customer={selectedCustomerForAbono}
          isOpen={!!selectedCustomerForAbono}
          onClose={() => setSelectedCustomerForAbono(null)}
        />
      )}

      {/* MODAL PARA AGREGAR CLIENTE FIADO */}
      <AddCustomerModal
        isOpen={isAddCustomerOpen}
        onClose={() => setIsAddCustomerOpen(false)}
      />
    </div>
  );
}
