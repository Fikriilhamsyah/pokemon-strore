import React, { createContext, useState } from "react";

export const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: any) => {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (product: any) => {
    const existing = cart.find(
      (item: any) => item.id === product.id
    );

    if (existing) {
      const updated = cart.map((item: any) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );

      setCart(updated);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id: number) => {
    const filtered = cart.filter(
      (item: any) => item.id !== id
    );

    setCart(filtered);
  };

  const increaseQty = (id: number) => {
    const updated = cart.map((item: any) =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    );

    setCart(updated);
  };

  const decreaseQty = (id: number) => {
    const updated = cart
      .map((item: any) =>
        item.id === id
          ? { ...item, qty: item.qty - 1 }
          : item
      )
      .filter((item: any) => item.qty > 0);

    setCart(updated);
  };

  const checkout = () => {
    alert("Checkout berhasil!");
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};