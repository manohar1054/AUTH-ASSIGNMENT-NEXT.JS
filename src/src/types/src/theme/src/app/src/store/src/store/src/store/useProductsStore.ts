import { create } from 'zustand';
import { Product } from '@/types';

interface ProductsState {
  products: Product[];
  total: number;
  loading: boolean;
  categories: string[];
  cache: Map<string, { data: Product[]; total: number; timestamp: number }>;
  fetchProducts: (limit?: number, skip?: number, search?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
}

const CACHE_TTL = 5 * 60 * 1000;

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  categories: [],
  cache: new Map(),

  fetchCategories: async () => {
    try {
      const res = await fetch('https://dummyjson.com/products/categories');
      const data = await res.json();
      set({ categories: data });
    } catch (error) {
      console.error(error);
    }
  },

  fetchProducts: async (limit = 10, skip = 0, search = '', category = '') => {
    const key = `products:${limit}:${skip}:${search}:${category}`;
    const cached = get().cache.get(key);
    const now = Date.now();

    if (cached && now - cached.timestamp < CACHE_TTL) {
      set({ products: cached.data, total: cached.total });
      return;
    }

    set({ loading: true });
    try {
      let url = '';
      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      } else if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      set((state) => {
        const newCache = new Map(state.cache);
        newCache.set(key, { data: data.products, total: data.total, timestamp: now });
        return { 
          products: data.products, 
          total: data.total, 
          cache: newCache, 
          loading: false 
        };
      });
    } catch (error) {
      console.error(error);
      set({ loading: false });
    }
  },
}));