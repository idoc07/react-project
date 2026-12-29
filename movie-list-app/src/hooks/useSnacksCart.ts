import { createContext, useContext } from 'react';
import type { SnackItem, SnackSize, CartItem } from '../types/snack';

export interface SnacksCartContextType {
  cart: CartItem[];
  totalItemsCount: number;
  totalPrice: number;
  addToCart: (item: SnackItem, size: SnackSize) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  clearCart: () => void;
}

export const SnacksCartContext = createContext<SnacksCartContextType | null>(null);

export function useSnacksCart() {
  const context = useContext(SnacksCartContext);
  if (!context) {
    throw new Error('useSnacksCart must be used within a SnacksCartProvider');
  }
  return context;
}