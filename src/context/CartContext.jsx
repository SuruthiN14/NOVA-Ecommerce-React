import React, { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nova-cart") || "[]"); }
    catch { return []; }
  });

  const save = (next) => {
    setCart(next);
    localStorage.setItem("nova-cart", JSON.stringify(next));
  };

  const addToCart = (product) => {
    const found = cart.find((item) => item.id === product.id);
    save(found
      ? cart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...cart, { ...product, quantity: 1 }]);
  };

  const changeQuantity = (id, amount) => {
    save(cart.map((item) => item.id === id
      ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  };

  const removeFromCart = (id) => save(cart.filter((item) => item.id !== id));
  const clearCart = () => save([]);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(() => ({
    cart, addToCart, changeQuantity, removeFromCart, clearCart, count, total
  }), [cart, count, total]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}