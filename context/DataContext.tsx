import React, { createContext, useState, useContext, useEffect } from 'react';
import { Product, Order, DataContextType } from '../types';
import { PRODUCTS } from '../constants';

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ord-123',
      customerName: 'Alice Freeman',
      email: 'alice@example.com',
      productCategory: 'Gift Boxes',
      productName: 'Luxury Rigid Gift Box',
      quantity: 500,
      material: 'Cardboard',
      details: 'Need gold foil stamping on the logo.',
      status: 'Pending',
      date: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      id: 'ord-124',
      customerName: 'Tech Solutions Inc',
      email: 'supply@techsol.com',
      productCategory: 'Business Cards',
      productName: 'Matte Business Cards',
      quantity: 2000,
      material: 'Standard',
      details: 'Urgent delivery needed.',
      status: 'Processing',
      date: new Date(Date.now() - 86400000 * 5).toISOString()
    }
  ]);

  // Load auth state from local storage to persist refresh
  useEffect(() => {
    const auth = localStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = (password: string) => {
    // Simple mock auth
    if (password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('admin_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_auth');
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString(),
      status: 'Pending'
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };
  
  const deleteOrder = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  return (
    <DataContext.Provider value={{
      products,
      orders,
      isAuthenticated,
      login,
      logout,
      updateProduct,
      addProduct,
      addOrder,
      updateOrderStatus,
      deleteOrder
    }}>
      {children}
    </DataContext.Provider>
  );
};