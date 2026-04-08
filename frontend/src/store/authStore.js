import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000;

const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      authenticatedAt: null,
      lastActivityAt: null,
      expiresAt: null,

      login: (data) =>
        set(() => {
          const now = Date.now();
          return {
            token: data.token,
            user: { name: data.name, email: data.email, role: data.role },
            isAuthenticated: true,
            authenticatedAt: now,
            lastActivityAt: now,
            expiresAt: now + SESSION_MAX_AGE_MS,
          };
        }),

      touchSession: () =>
        set((state) => {
          if (!state.isAuthenticated) {
            return state;
          }

          const now = Date.now();
          return {
            lastActivityAt: now,
            expiresAt: now + SESSION_MAX_AGE_MS,
          };
        }),

      setUser: (user) => set({ user }),

      setProfile: (profile) =>
        set((state) => ({
          user: state.user ? { ...state.user, profile } : state.user,
        })),

      logout: () =>
        set({
          token: null,
          user: null,
          isAuthenticated: false,
          authenticatedAt: null,
          lastActivityAt: null,
          expiresAt: null,
        }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

export default useAuthStore;
