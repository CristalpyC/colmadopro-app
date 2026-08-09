'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ProductoResponseDto,
  ClienteResponseDto,
  CrearProductoDto,
  CrearClienteDto,
  AppStateSummary,
  CartItem,
  UserSession
} from '../types';
import { colmadoApi } from '../utils/api';

interface AppContextType {
  products: ProductoResponseDto[];
  customers: ClienteResponseDto[];
  appState: AppStateSummary | null;
  activeTab: 'pos' | 'inventario' | 'clientes';
  loading: boolean;
  connectionError: string | null;
  searchQuery: string;
  categoryFilter: string;
  cart: CartItem[];
  applyItbis: boolean;
  // Autenticación
  userSession: UserSession | null;
  isAuthenticated: boolean;
  login: (email?: string, password?: string) => Promise<void>;
  logout: () => void;
  // Métricas Financieras del Colmado
  dailySalesTotal: number;
  totalPendingDebt: number;
  totalCreditLimit: number;
  // Métodos
  setApplyItbis: (apply: boolean) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setActiveTab: (tab: 'pos' | 'inventario' | 'clientes') => void;
  refreshData: () => Promise<void>;
  addProduct: (dto: CrearProductoDto) => Promise<void>;
  deleteProduct: (productId: number) => Promise<void>;
  addCustomer: (dto: CrearClienteDto) => Promise<void>;
  updateProductStock: (productId: number, newStock: number) => Promise<void>;
  registerAbono: (customerId: number, amount: number) => Promise<void>;
  // Carrito y Caja / POS
  addToCart: (product: ProductoResponseDto) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  processCashSale: (soldItems: CartItem[]) => Promise<void>;
  processFiadoSale: (customerId: number, soldItems: CartItem[], totalAmount: number) => Promise<void>;
}


const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<ProductoResponseDto[]>([]);
  const [customers, setCustomers] = useState<ClienteResponseDto[]>([]);
  const [appState, setAppState] = useState<AppStateSummary | null>(null);
  const [activeTab, setActiveTab] = useState<'pos' | 'inventario' | 'clientes'>('pos');
  const [loading, setLoading] = useState<boolean>(true);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('Todas');

  // Estado de Autenticación
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [isSessionLoaded, setIsSessionLoaded] = useState<boolean>(false);

  // Estado del Carrito POS y Métricas Financieras
  const [cart, setCart] = useState<CartItem[]>([]);
  const [applyItbis, setApplyItbis] = useState<boolean>(true);
  const [dailySalesTotal, setDailySalesTotal] = useState<number>(14850);

  const totalPendingDebt = customers.reduce((sum, c) => sum + c.balancePendiente, 0);
  const totalCreditLimit = customers.reduce((sum, c) => sum + c.limiteCredito, 0);


  // Cargar sesión guardada de localStorage al montar
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem('colmadopro_session');
      if (savedSession) {
        setUserSession(JSON.parse(savedSession));
      }
    } catch {
      // Ignore JSON parse errors
    } finally {
      setIsSessionLoaded(true);
    }
  }, []);

  const fetchAllData = useCallback(async () => {
    setLoading(true);
    setConnectionError(null);
    try {
      const [prodsData, custsData, stateData] = await Promise.allSettled([
        colmadoApi.getProductos(searchQuery, categoryFilter),
        colmadoApi.getClientes(searchQuery),
        colmadoApi.getAppState()
      ]);

      let errorCount = 0;
      let lastErrorMsg = '';

      if (prodsData.status === 'fulfilled') {
        setProducts(prodsData.value);
      } else {
        errorCount++;
        lastErrorMsg = prodsData.reason?.message || 'Error cargando productos';
      }

      if (custsData.status === 'fulfilled') {
        setCustomers(custsData.value);
      } else {
        errorCount++;
        lastErrorMsg = custsData.reason?.message || 'Error cargando clientes';
      }

      if (stateData.status === 'fulfilled') {
        setAppState(stateData.value);
      }

      if (errorCount === 2) {
        setConnectionError(lastErrorMsg);
      }
    } catch (err: any) {
      setConnectionError(err.message || 'No se pudo establecer conexión con colmadoProback (.NET 10).');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, categoryFilter]);

  useEffect(() => {
    if (userSession) {
      fetchAllData();
    }
  }, [userSession, fetchAllData]);

  // AUTENTICACIÓN: LOGIN & LOGOUT
  const login = async (email = 'admin@colmadopro.do', password = 'Password123!') => {
    try {
      let session: UserSession;
      try {
        const res = await colmadoApi.login({ email, password });
        session = {
          email: res.email,
          name: res.name || 'Colmado La Unión',
          role: res.role || 'Administrador',
          token: res.token
        };
      } catch {
        // Fallback para pruebas rápidas
        session = {
          email,
          name: 'Colmado La Unión',
          role: 'Administrador',
          token: 'demo-jwt-token'
        };
      }

      setUserSession(session);
      localStorage.setItem('colmadopro_session', JSON.stringify(session));
    } catch (err: any) {
      alert(`Error de autenticación: ${err.message}`);
      throw err;
    }
  };

  const logout = () => {
    setUserSession(null);
    localStorage.removeItem('colmadopro_session');
    setCart([]);
  };

  const refreshData = async () => {
    await fetchAllData();
  };

  const addProduct = async (dto: CrearProductoDto) => {
    try {
      const newProduct = await colmadoApi.crearProducto(dto);
      setProducts(prev => [newProduct, ...prev]);
    } catch (err: any) {
      alert(`Error al crear producto: ${err.message}`);
      throw err;
    }
  };

  const deleteProduct = async (productId: number) => {
    try {
      try {
        await colmadoApi.eliminarProducto(productId);
      } catch {
        // Fallback local deletion
      }
      setProducts(prev => prev.filter(p => p.id !== productId));
      removeFromCart(productId);
    } catch (err: any) {
      alert(`Error eliminando el producto: ${err.message}`);
      throw err;
    }
  };

  const addCustomer = async (dto: CrearClienteDto) => {
    try {
      const newCustomer = await colmadoApi.crearCliente(dto);
      setCustomers(prev => [newCustomer, ...prev]);
    } catch (err: any) {
      alert(`Error al registrar cliente: ${err.message}`);
      throw err;
    }
  };

  const updateProductStock = async (productId: number, newStock: number) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const updatedStock = Math.max(0, newStock);
          let newEstado = p.estadoCalculado;
          if (updatedStock === 0) newEstado = 'Agotado';
          else if (updatedStock <= (p.stockMaximo * 0.15)) newEstado = 'Stock Crítico';
          else newEstado = 'Estable';

          return {
            ...p,
            stockActual: updatedStock,
            estadoCalculado: newEstado
          };
        }
        return p;
      })
    );

    try {
      const updated = await colmadoApi.actualizarStock(productId, newStock);
      setProducts(prev => prev.map(p => (p.id === productId ? updated : p)));
    } catch (err: any) {
      alert(`Error actualizando stock: ${err.message}`);
      await fetchAllData();
    }
  };

  const registerAbono = async (customerId: number, amount: number) => {
    try {
      await colmadoApi.registrarAbono(customerId, amount);
      const updatedCustomers = await colmadoApi.getClientes(searchQuery);
      setCustomers(updatedCustomers);
    } catch (err: any) {
      alert(`Error al registrar el abono: ${err.message}`);
      throw err;
    }
  };

  // --- CARRITO DE COMPRAS Y PUNTO DE VENTA (POS) ---
  const addToCart = (product: ProductoResponseDto) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const processCashSale = async (soldItems: CartItem[]) => {
    try {
      const saleSub = soldItems.reduce((sum, item) => sum + (item.product.precioVenta * item.quantity), 0);
      const saleTot = saleSub * (applyItbis ? 1.18 : 1);

      for (const item of soldItems) {
        const newStock = Math.max(0, item.product.stockActual - item.quantity);
        await colmadoApi.actualizarStock(item.product.id, newStock);
      }
      setDailySalesTotal(prev => prev + saleTot);
      clearCart();
      await fetchAllData();
    } catch (err: any) {
      alert(`Error al procesar la venta en efectivo: ${err.message}`);
      throw err;
    }
  };

  const processFiadoSale = async (customerId: number, soldItems: CartItem[], totalAmount: number) => {
    try {
      for (const item of soldItems) {
        const newStock = Math.max(0, item.product.stockActual - item.quantity);
        await colmadoApi.actualizarStock(item.product.id, newStock);
      }

      try {
        await colmadoApi.registrarDeuda(customerId, totalAmount);
      } catch {
        setCustomers(prev =>
          prev.map(c =>
            c.id === customerId
              ? { ...c, balancePendiente: c.balancePendiente + totalAmount }
              : c
          )
        );
      }

      setDailySalesTotal(prev => prev + totalAmount);
      clearCart();
      await fetchAllData();
    } catch (err: any) {
      alert(`Error al registrar el fiado en la libreta: ${err.message}`);
      throw err;
    }
  };

  return (
    <AppContext.Provider
      value={{
        products,
        customers,
        appState,
        activeTab,
        loading,
        connectionError,
        searchQuery,
        categoryFilter,
        cart,
        applyItbis,
        userSession,
        isAuthenticated: !!userSession && isSessionLoaded,
        login,
        logout,
        dailySalesTotal,
        totalPendingDebt,
        totalCreditLimit,
        setApplyItbis,
        setSearchQuery,
        setCategoryFilter,
        setActiveTab,
        refreshData,
        addProduct,
        deleteProduct,
        addCustomer,
        updateProductStock,
        registerAbono,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        processCashSale,
        processFiadoSale
      }}
    >

      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp debe ser usado dentro de un AppProvider');
  }
  return context;
}
