import { create } from 'zustand';

export type Product = {
  id: string;
  name: string;
  price: number;
};

export type CartItem = Product & { qty: number };

type CartState = {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  clear: () => void;
  totalCount: () => number;
  totalPrice: () => number;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  add: (p) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === p.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === p.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...p, qty: 1 }] };
    }),

  remove: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  clear: () => set({ items: [] }),

  totalCount: () => get().items.reduce((a, b) => a + b.qty, 0),

  totalPrice: () => get().items.reduce((a, b) => a + b.qty * b.price, 0),
}));
