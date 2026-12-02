import { PlacedOrder } from '../types/shop';

const KEY = 'orocha.orders.v1';

export function loadOrders(): PlacedOrder[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: PlacedOrder) {
  try {
    const rest = loadOrders().filter((o) => o.id !== order.id);
    localStorage.setItem(KEY, JSON.stringify([order, ...rest].slice(0, 20)));
  } catch {
    // Penyimpanan tidak tersedia (mode privat, dll). Pesanan tetap berhasil dibuat.
  }
}

// Menerima "orc-123456", "ORC123456", atau "ORC-123456 ".
export function normalizeCode(input: string): string {
  const v = input.trim().toUpperCase().replace(/\s+/g, '');
  const m = v.match(/^ORC-?(\d+)$/);
  return m ? `ORC-${m[1]}` : v;
}
