import { describe, expect, it } from 'vitest';
import AppReducer from '../reducer/AppReducer';
import { loadOrders, saveOrders } from '../services/orderStorage';

const samples = [{ orderId: 1, status: 'Pending' }];

describe('order persistence', () => {
  it('restores changes and keeps an explicitly empty order list', () => {
    const values = new Map();
    const storage = () => ({
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    });
    let state = { orders: loadOrders(storage, samples) };
    state = AppReducer(state, { type: 'ADD_ORDER', payload: { orderId: 2, status: 'Pending' } });
    state = AppReducer(state, {
      type: 'UPDATE_ORDER_STATUS',
      payload: { orderId: 2, status: 'Delivered' },
    });
    state = AppReducer(state, { type: 'DELETE_ORDER', payload: 1 });
    saveOrders(storage, state.orders);
    expect(loadOrders(storage, samples)).toEqual([{ orderId: 2, status: 'Delivered' }]);

    saveOrders(storage, []);
    expect(loadOrders(storage, samples)).toEqual([]);
  });

  it('uses sample orders if saved data is malformed or storage is blocked', () => {
    expect(loadOrders(() => ({ getItem: () => '[null]' }), samples)).toBe(samples);
    const blocked = () => { throw new Error('Storage disabled'); };
    expect(loadOrders(blocked, samples)).toBe(samples);
    expect(() => saveOrders(blocked, samples)).not.toThrow();
  });
});
