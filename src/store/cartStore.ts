import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, ProductVariant } from '../types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, variant: ProductVariant, qty?: number) => void;
  removeItem: (productId: string, variantColor: string) => void;
  updateQty: (productId: string, variantColor: string, qty: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  total: () => number;
  itemCount: () => number;
  userCarts: Record<string, CartItem[]>;
  syncUser: (oldUserId: string | null, newUserId: string | null) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      userCarts: {},
      isOpen: false,
      addItem: (product, variant, qty = 1) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === product.id && i.selectedVariant.color === variant.color
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id && i.selectedVariant.color === variant.color
                  ? { ...i, quantity: i.quantity + qty }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity: qty, selectedVariant: variant }] };
        });
      },
      removeItem: (productId, variantColor) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.product.id === productId && i.selectedVariant.color === variantColor)
          ),
        }));
      },
      updateQty: (productId, variantColor, qty) => {
        if (qty < 1) {
          get().removeItem(productId, variantColor);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId && i.selectedVariant.color === variantColor
              ? { ...i, quantity: qty }
              : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      syncUser: (oldId, newId) => {
        set((state) => {
          const oldKey = oldId || 'guest';
          const newKey = newId || 'guest';
          const updatedCarts = { ...state.userCarts, [oldKey]: state.items };
          return {
            userCarts: updatedCarts,
            items: updatedCarts[newKey] || [],
          };
        });
      },
    }),
    { name: 'wifty-cart' }
  )
);
