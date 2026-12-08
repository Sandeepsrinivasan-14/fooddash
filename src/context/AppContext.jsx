import React, { createContext, useReducer, useEffect, useContext } from 'react';
import AppReducer from '../reducer/AppReducer';
import { MOCK_ORDERS } from '../services/mockData';
import { loadOrders, saveOrders } from '../services/orderStorage';

export const AppContext = createContext();

const getInitialTheme = () => {
  try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, undefined, () => ({
    orders: loadOrders(() => globalThis.localStorage, MOCK_ORDERS),
    filteredRestaurant: '',
    loading: false,
    error: null,
    theme: getInitialTheme(),
  }));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    try { localStorage.setItem('theme', state.theme); } catch { /* localStorage unavailable */ }
  }, [state.theme]);

  useEffect(() => {
    saveOrders(() => globalThis.localStorage, state.orders);
  }, [state.orders]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
