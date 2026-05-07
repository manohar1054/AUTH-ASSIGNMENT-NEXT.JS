import { create } from 'zustand';
import { User } from '@/types';

interface UsersState {
  users: User[];
  total: number;
  loading: boolean;
  cache: Map<string, { data: User[]; total: number; timestamp: number }>;
  fetchUsers: (limit?: number, skip?: number, search?: string) => Promise<void>;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  cache: new Map(),

  fetchUsers: async (limit = 10, skip = 0, search = '') => {
    const key = `users:${limit}:${skip}:${search}`;
    const cached = get().cache.get(key);
    const now = Date.now();

    // Check cache
    if (cached && now - cached.timestamp < CACHE_TTL) {
      set({ users: cached.data, total: cached.total });
      return;
    }

    set({ loading: true });
    try {
      const url = search
        ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

      const res = await fetch(url);
      const data = await res.json();

      // Update Cache
      set((state) => {
        const newCache = new Map(state.cache);
        newCache.set(key, { data: data.users, total: data.total, timestamp: now });
        return { 
          users: data.users, 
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