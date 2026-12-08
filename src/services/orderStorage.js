const ordersKey = 'fooddash.orders.v1';

export function loadOrders(storage, sampleOrders) {
  try {
    const raw = storage().getItem(ordersKey);
    const saved = raw === null ? null : JSON.parse(raw);
    if (Array.isArray(saved) && saved.every(order => order && Number.isSafeInteger(order.orderId))) {
      return saved;
    }
  } catch {
    // Stored data may be unavailable or unreadable.
  }
  return sampleOrders;
}

export function saveOrders(storage, orders) {
  try {
    storage().setItem(ordersKey, JSON.stringify(orders));
  } catch {
    // Orders remain usable for the current session.
  }
}
