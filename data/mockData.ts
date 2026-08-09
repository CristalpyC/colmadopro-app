import { ProductoResponseDto, ClienteResponseDto } from '../types';

export const INITIAL_PRODUCTS: ProductoResponseDto[] = [
  {
    id: 1,
    nombre: 'Arroz Selecto Campo (5lb)',
    categoria: 'Arroz y Granos',
    stockActual: 220,
    stockMaximo: 500,
    unidadMedida: 'lb',
    precioVenta: 35,
    estadoCalculado: 'Estable',
    imagenUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    nombre: 'Salami Súper Especial Induveca',
    categoria: 'Embutidos',
    stockActual: 12,
    stockMaximo: 100,
    unidadMedida: 'lb',
    precioVenta: 160,
    estadoCalculado: 'Stock Crítico',
    imagenUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    nombre: 'Refresco Coca-Cola 2 Litros',
    categoria: 'Refrescos',
    stockActual: 5,
    stockMaximo: 40,
    unidadMedida: 'ud',
    precioVenta: 85,
    estadoCalculado: 'Stock Crítico',
    imagenUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    nombre: 'Habichuelas Rojas La Famosa 15oz',
    categoria: 'Enlatados',
    stockActual: 24,
    stockMaximo: 60,
    unidadMedida: 'ud',
    precioVenta: 65,
    estadoCalculado: 'Estable',
    imagenUrl: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    nombre: 'Leche Evaporada Carnation 315g',
    categoria: 'Lácteos',
    stockActual: 35,
    stockMaximo: 80,
    unidadMedida: 'ud',
    precioVenta: 60,
    estadoCalculado: 'Estable',
    imagenUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 6,
    nombre: 'Queso Cheddar Sosúa',
    categoria: 'Lácteos',
    stockActual: 0,
    stockMaximo: 50,
    unidadMedida: 'lb',
    precioVenta: 240,
    estadoCalculado: 'Agotado',
    imagenUrl: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 7,
    nombre: 'Aceite de Cocina Crisol 1.5L',
    categoria: 'Otros',
    stockActual: 18,
    stockMaximo: 50,
    unidadMedida: 'ud',
    precioVenta: 220,
    estadoCalculado: 'Estable',
    imagenUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 8,
    nombre: 'Malta Morena 12oz',
    categoria: 'Refrescos',
    stockActual: 14,
    stockMaximo: 48,
    unidadMedida: 'ud',
    precioVenta: 45,
    estadoCalculado: 'Estable',
    imagenUrl: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_CUSTOMERS: ClienteResponseDto[] = [
  {
    id: 1,
    nombre: 'Juan Pérez',
    apodo: 'El Primo',
    telefono: '809-555-0123',
    limiteCredito: 5000,
    balancePendiente: 4750,
    porcentajeUsoCredito: 95,
    estadoRiesgo: 'Alerta',
    historialAbonos: []
  },
  {
    id: 2,
    nombre: 'María Vargas',
    apodo: 'Doña Mary',
    telefono: '829-555-9876',
    limiteCredito: 3000,
    balancePendiente: 800,
    porcentajeUsoCredito: 26.6,
    estadoRiesgo: 'Normal',
    historialAbonos: []
  },
  {
    id: 3,
    nombre: 'Ramón Santana',
    apodo: 'Mon el Carpintero',
    telefono: '849-555-4321',
    limiteCredito: 6000,
    balancePendiente: 6200,
    porcentajeUsoCredito: 103.3,
    estadoRiesgo: 'Excedido',
    historialAbonos: []
  }
];
