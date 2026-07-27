import React, { createContext, useContext, useEffect, useState } from "react";
const CartContext = createContext();
export const useCart = () => useContext(CartContext);
const readSavedCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    localStorage.removeItem("cart");
    return [];
  }
};
export function CartProvider({ children }) {
  const [cart, setCart] = useState(readSavedCart);
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  const addToCart = (book) =>
    setCart((c) => {
      const f = c.find((i) => i.id === book.id);
      return f
        ? c.map((i) => (i.id === book.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...book, qty: 1 }];
    });
  const updateQty = (id, qty) =>
    setCart((c) =>
      c.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, Number(qty) || 1) } : i,
      ),
    );
  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        total,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
