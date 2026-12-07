import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const KEY = 'aurora.cart';

export function CartProvider({ children }) {
  // Lazy initial state: cart survives a page refresh (localStorage)
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) ?? []; } catch { return []; }
  });
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(items)), [items]);

  const addToCart = ({ id, title, price, image }) =>
    setItems((prev) => prev.some((i) => i.id === id)
      ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
      : [...prev, { id, title, price, image, qty: 1 }]);
  const increase = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
  const decrease = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i)));
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  const value = useMemo(() => ({
    items, addToCart, increase, decrease, remove, clear,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((sum, i) => sum + i.price * i.qty, 0),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
