import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { CartItem } from '../types/shop';

export const FREE_SHIPPING_MIN = 75000;
export const SHIPPING_FEE = 10000;
const PROMO_CODE = 'JATUHCINTA';
const PROMO_RATE = 0.1;

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'qty'>, qty: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoApplied: boolean;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: {children: React.ReactNode;}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promoApplied, setPromoApplied] = useState(false);

  const addItem = useCallback((item: Omit<CartItem, 'qty'>, qty: number) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.key === item.key);
      if (existing) {
        return prev.map((i) => i.key === item.key ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
    qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => i.key === key ? { ...i, qty } : i)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setPromoApplied(false);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const ok = code.trim().toUpperCase() === PROMO_CODE;
    if (ok) setPromoApplied(true);
    return ok;
  }, []);

  const removePromo = useCallback(() => setPromoApplied(false), []);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * PROMO_RATE) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = items.length === 0 || afterDiscount >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
    return {
      items,
      addItem,
      updateQty,
      removeItem,
      clear,
      count,
      subtotal,
      discount,
      shipping,
      total: afterDiscount + shipping,
      promoApplied,
      applyPromo,
      removePromo
    };
  }, [items, promoApplied, addItem, updateQty, removeItem, clear, applyPromo, removePromo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}