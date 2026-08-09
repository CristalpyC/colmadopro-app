import {
  ProductoResponseDto,
  CrearProductoDto,
  ClienteResponseDto,
  CrearClienteDto,
  TransaccionAbonoResponseDto,
  AppStateSummary,
  LoginRequestDto,
  LoginResponseDto
} from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://colmadoproback-2.onrender.com';

async function fetchJson<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!res.ok) {
      let errorMessage = `Error ${res.status}: ${res.statusText}`;
      try {
        const errorData = await res.json();
        if (errorData?.mensaje) {
          errorMessage = errorData.mensaje;
        } else if (typeof errorData === 'string') {
          errorMessage = errorData;
        }
      } catch {
        // Fallback to HTTP status error message
      }
      throw new Error(errorMessage);
    }

    return (await res.json()) as T;
  } catch (err: any) {
    if (err.name === 'TypeError' && err.message?.includes('fetch')) {
      throw new Error(`No se pudo conectar con el backend en ${API_BASE_URL}. Asegúrate de que colmadoProback esté ejecutándose en .NET 10.`);
    }
    throw err;
  }
}

export const colmadoApi = {
  // --- PRODUCTOS ---
  async getProductos(search?: string, categoria?: string): Promise<ProductoResponseDto[]> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (categoria && categoria !== 'Todas') params.append('categoria', categoria);
    
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return fetchJson<ProductoResponseDto[]>(`/api/Productos${queryString}`);
  },

  async getProductoById(id: number): Promise<ProductoResponseDto> {
    return fetchJson<ProductoResponseDto>(`/api/Productos/${id}`);
  },

  async crearProducto(dto: CrearProductoDto): Promise<ProductoResponseDto> {
    return fetchJson<ProductoResponseDto>('/api/Productos', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
  },

  async actualizarStock(id: number, nuevoStock: number): Promise<ProductoResponseDto> {
    return fetchJson<ProductoResponseDto>(`/api/Productos/${id}/stock`, {
      method: 'PUT',
      body: JSON.stringify({ nuevoStock }),
    });
  },

  async eliminarProducto(id: number): Promise<void> {
    const url = `${API_BASE_URL}/api/Productos/${id}`;
    const res = await fetch(url, { method: 'DELETE' });
    if (!res.ok && res.status !== 204) {
      throw new Error(`Error ${res.status}: No se pudo eliminar el producto`);
    }
  },

  // --- AUTH ---
  async login(dto: LoginRequestDto): Promise<LoginResponseDto> {
    return fetchJson<LoginResponseDto>('/api/Auth/login', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
  },

  // --- CLIENTES ---
  async getClientes(search?: string): Promise<ClienteResponseDto[]> {
    const queryString = search ? `?search=${encodeURIComponent(search)}` : '';
    return fetchJson<ClienteResponseDto[]>(`/api/Clientes${queryString}`);
  },

  async getClienteById(id: number): Promise<ClienteResponseDto> {
    return fetchJson<ClienteResponseDto>(`/api/Clientes/${id}`);
  },

  async crearCliente(dto: CrearClienteDto): Promise<ClienteResponseDto> {
    return fetchJson<ClienteResponseDto>('/api/Clientes', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
  },

  async registrarAbono(clienteId: number, montoAbonado: number): Promise<TransaccionAbonoResponseDto> {
    return fetchJson<TransaccionAbonoResponseDto>(`/api/Clientes/${clienteId}/abonos`, {
      method: 'POST',
      body: JSON.stringify({ montoAbonado }),
    });
  },

  async registrarDeuda(clienteId: number, montoDeuda: number): Promise<ClienteResponseDto> {
    return fetchJson<ClienteResponseDto>(`/api/Clientes/${clienteId}/deuda`, {
      method: 'POST',
      body: JSON.stringify({ montoDeuda }),
    });
  },

  // --- STATE ---
  async getAppState(): Promise<AppStateSummary> {
    return fetchJson<AppStateSummary>('/api/State');
  }
};
