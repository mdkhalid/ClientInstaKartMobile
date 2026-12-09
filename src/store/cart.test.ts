import { create } from 'zustand';
import { cartApi } from '../api';

interface CartState {
  cart: any | null;
  isLoading: boolean;
  fetch: () => Promise<void>;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clear: () => Promise<void>;
}

const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,
  fetch: async () => {
    try {
      const res = await cartApi.get(undefined);
      set({ cart: res.data.data ?? null });
    } catch {
      // silent
    }
  },
  addItem: async (productId, quantity = 1) => {
    try {
      const res = await cartApi.addItem(productId, quantity);
      set({ cart: res.data.data ?? null });
    } catch {
      // silent
    }
  },
  removeItem: async (productId) => {
    try {
      const res = await cartApi.removeItem(productId);
      set({ cart: res.data.data ?? null });
    } catch {
      // silent
    }
  },
  clear: async () => {
    await cartApi.clear();
    set({ cart: null });
  },
}));

describe('Cart Store Logic', () => {
  test('store can be created', () => {
    expect(useCartStore).toBeDefined();
  });

  test('addItem function exists', () => {
    expect(typeof useCartStore.getState().addItem).toBe('function');
  });

  test('removeItem function exists', () => {
    expect(typeof useCartStore.getState().removeItem).toBe('function');
  });

  test('clear function exists', () => {
    expect(typeof useCartStore.getState().clear).toBe('function');
  });
});