export type SnackSize = 'S' | 'M' | 'L';
export type SnackCategory = 'popcorn' | 'drinks' | 'combos';

export interface SnackItem {
  id: string;
  name: string;
  description: string;
  category: SnackCategory;
  emoji: string;
  prices: Record<SnackSize, number>;
}

export interface CartItem {
  cartId: string;
  snackId: string;
  name: string;
  size: SnackSize;
  unitPrice: number;
  quantity: number;
  emoji: string;
}