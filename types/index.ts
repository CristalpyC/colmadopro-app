export type UnitOfMeasure = 'ud' | 'lb' | 'Unidad' | 'Libra';

export type Category = 'Refrescos' | 'Enlatados' | 'Arroz y Granos' | 'Lácteos' | 'Embutidos' | 'Otros';

export type EstadoCalculadoStock = 'Estable' | 'Stock Crítico' | 'Agotado';

export type EstadoRiesgoCliente = 'Normal' | 'Alerta' | 'Excedido';

export interface ProductoResponseDto {
  id: number;
  nombre: string;
  categoria: Category | string;
  stockActual: number;
  stockMaximo: number;
  unidadMedida: 'ud' | 'lb' | string;
  precioVenta: number;
  estadoCalculado: EstadoCalculadoStock | string;
  imagenUrl?: string;
}

export interface CrearProductoDto {
  nombre: string;
  categoria: string;
  stockActual: number;
  stockMaximo: number;
  unidadMedida: 'ud' | 'lb';
  precioVenta: number;
  imagenUrl?: string;
}


export interface ActualizarStockDto {
  nuevoStock: number;
}

export interface TransaccionAbonoResponseDto {
  id: number;
  clienteId: number;
  montoAbonado: number;
  fechaRegistro: string;
}

export interface ClienteResponseDto {
  id: number;
  nombre: string;
  apodo: string;
  telefono: string;
  limiteCredito: number;
  balancePendiente: number;
  porcentajeUsoCredito: number;
  estadoRiesgo: EstadoRiesgoCliente | string;
  historialAbonos: TransaccionAbonoResponseDto[];
}

export interface CrearClienteDto {
  nombre: string;
  apodo: string;
  telefono: string;
  limiteCredito: number;
}

export interface RegistrarDeudaDto {
  montoDeuda: number;
}

export interface CartItem {
  product: ProductoResponseDto;
  quantity: number;
}

export interface UserSession {
  email: string;
  name: string;
  role: string;
  token: string;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface LoginResponseDto {
  token: string;
  email: string;
  name: string;
  role: string;
  expiration: string;
}

export interface AppStateSummary {
  serviceName: string;
  singletonInstanceId: string;
  upTimeSeconds: number;
  upTimeFormatted: string;
  databaseStatus: string;
  environment: string;
  serverTime: string;
}



