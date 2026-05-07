import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // For localStorage caching

// Types
interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  phone: string;
  company: { name: string };
  image: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  images: string[];
  description: string;
}

interface AppState {
  // Auth State
  token: string | null;
  user: any | null;
  setAuth: (token: string, user: any) => void;
  logout: () => void;

  // Users State
  users: User[];
  totalUsers: number;
  fetchUsers: (limit?: number, skip?: number, search?: string) => Promise<void>;
  
  // Products State
  products: Product[];
  totalProducts: number;
  categories: string[];
  fetchProducts: (limit?: number, skip?: number, search?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      token: null,
      user: null,
      users: [],
      totalUsers: 0,
      products: [],
      totalProducts: 0,
      categories: [],

      // Auth Actions
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),

      // Fetch Users with Caching Logic (Simple check if data exists could be added here)
      fetchUsers: async (limit = 10, skip = 0, search = '') => {
        try {
          let url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
          if (search) {
            url = `https://dummyjson.com/users/search?q=${search}`;
          }
          
          const res = await fetch(url);
          const data = await res.json();
          
          set({ 
            users: data.users || data, // Handle search result structure vs list structure
            totalUsers: data.total || (data.users ? data.users.length : 0) 
          });
        } catch (error) {
          console.error("Failed to fetch users", error);
        }
      },

      // Fetch Products
      fetchProducts: async (limit = 10, skip = 0, search = '', category = '') => {
        try {
          let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
          
          if (category) {
            url = `https://dummyjson.com/products/category/${category}`;
          } else if (search) {
            url = `https://dummyjson.com/products/search?q=${search}`;
          }

          const res = await fetch(url);
          const data = await res.json();
          
          set({ 
            products: data.products || data, 
            totalProducts: data.total || (data.products ? data.products.length : 0) 
          });
        } catch (error) {
          console.error("Failed to fetch products", error);
        }
      },

      fetchCategories: async () => {
        try {
          const res = await fetch('https://dummyjson.com/products/categories');
          const data = await res.json();
          set({ categories: data });
        } catch (error) {
          console.error("Failed to fetch categories", error);
        }
      }
    }),
    {
      name: 'app-storage', // Name for localStorage
      partialize: (state) => ({ token: state.token, user: state.user }), // Only persist auth
    }
  )
);