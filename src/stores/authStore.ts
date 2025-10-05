import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localforage from 'localforage';
import { User } from '@/src/domain/entities/User';
import { UserStatusValue } from '@/src/domain/value-objects/UserStatus';
import { getUserById } from '@/src/infrastructure/datasources/mock';

/**
 * Authentication store state
 */
interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

/**
 * Authentication store actions
 */
interface AuthActions {
  setCurrentUser: (user: User | null) => void;
  login: (userId: string) => Promise<void>;
  logout: () => void;
  updateUserStatus: (status: string, message?: string) => void;
}

/**
 * Authentication store
 * Manages current user state and authentication
 */
export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      // State
      currentUser: null,
      isAuthenticated: false,
      loading: false,

      // Actions
      setCurrentUser: (user) => {
        set({
          currentUser: user,
          isAuthenticated: !!user,
        });
      },

      login: async (userId) => {
        set({ loading: true });
        try {
          const user = getUserById(userId);
          if (user) {
            set({
              currentUser: user,
              isAuthenticated: true,
              loading: false,
            });
          } else {
            throw new Error('User not found');
          }
        } catch (error) {
          console.error('Login error:', error);
          set({ loading: false });
          throw error;
        }
      },

      logout: () => {
        set({
          currentUser: null,
          isAuthenticated: false,
        });
      },

      updateUserStatus: (status, message) => {
        const { currentUser } = get();
        if (currentUser) {
          currentUser.setStatus(status as UserStatusValue, message);
          // Trigger re-render by creating new reference
          set({ currentUser });
        }
      },
    }),
    {
      name: 'slack-auth-storage',
      storage: createJSONStorage(() => localforage),
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
