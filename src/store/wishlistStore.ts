import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types';

interface WishlistStore {
  items: Product[];
  toggle: (product: Product) => void;
  has: (productId: string) => boolean;
  clear: () => void;
  userLists: Record<string, Product[]>;
  syncUser: (oldUserId: string | null, newUserId: string | null) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      userLists: {},
      toggle: (product) => {
        set((state) => {
          const exists = state.items.find((p) => p.id === product.id);
          if (exists) return { items: state.items.filter((p) => p.id !== product.id) };
          return { items: [...state.items, product] };
        });
      },
      has: (productId) => get().items.some((p) => p.id === productId),
      clear: () => set({ items: [] }),
      syncUser: (oldId, newId) => {
        set((state) => {
          const oldKey = oldId || 'guest';
          const newKey = newId || 'guest';
          const updatedLists = { ...state.userLists, [oldKey]: state.items };
          return {
            userLists: updatedLists,
            items: updatedLists[newKey] || [],
          };
        });
      },
    }),
    { name: 'wifty-wishlist' }
  )
);
