import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { SnackItem, SnackSize, CartItem } from '../types/snack';

const STORAGE_KEY = 'cinema_snacks_cart';

interface SnacksCartContextType {
  cart: CartItem[];
  totalItemsCount: number;
  totalPrice: number;
  addToCart: (item: SnackItem, size: SnackSize) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  clearCart: () => void;
}

const SnacksCartContext = createContext<SnacksCartContextType | null>(null);

export function SnacksCartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: SnackItem, size: SnackSize) => {
    const cartId = `${item.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.cartId === cartId);
      if (existing) {
        return prev.map((c) =>
          c.cartId === cartId ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartId,
          snackId: item.id,
          name: item.name,
          size,
          unitPrice: item.prices[size],
          quantity: 1,
          emoji: item.emoji,
        },
      ];
    });
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <SnacksCartContext.Provider
      value={{
        cart,
        totalItemsCount,
        totalPrice,
        addToCart,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </SnacksCartContext.Provider>
  );
}

export function useSnacksCart() {
  const context = useContext(SnacksCartContext);
  if (!context) {
    throw new Error('useSnacksCart must be used within a SnacksCartProvider');
  }
  return context;
}