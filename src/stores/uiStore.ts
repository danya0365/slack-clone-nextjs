import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localforage from 'localforage';

/**
 * UI store state
 */
interface UIState {
  isSidebarOpen: boolean;
  isThreadPanelOpen: boolean;
  activeSection: 'channels' | 'dms' | 'threads' | 'mentions';
  theme: 'light' | 'dark' | 'system';
  sidebarWidth: number;
}

/**
 * UI store actions
 */
interface UIActions {
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  toggleThreadPanel: () => void;
  setThreadPanelOpen: (isOpen: boolean) => void;
  setActiveSection: (section: UIState['activeSection']) => void;
  setTheme: (theme: UIState['theme']) => void;
  setSidebarWidth: (width: number) => void;
}

/**
 * UI store
 * Manages UI state like sidebar, theme, etc.
 */
export const useUIStore = create<UIState & UIActions>()(
  persist(
    (set) => ({
      // State
      isSidebarOpen: true,
      isThreadPanelOpen: false,
      activeSection: 'channels',
      theme: 'light',
      sidebarWidth: 260,

      // Actions
      toggleSidebar: () => {
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
      },

      setSidebarOpen: (isOpen) => {
        set({ isSidebarOpen: isOpen });
      },

      toggleThreadPanel: () => {
        set((state) => ({ isThreadPanelOpen: !state.isThreadPanelOpen }));
      },

      setThreadPanelOpen: (isOpen) => {
        set({ isThreadPanelOpen: isOpen });
      },

      setActiveSection: (section) => {
        set({ activeSection: section });
      },

      setTheme: (theme) => {
        set({ theme });
      },

      setSidebarWidth: (width) => {
        set({ sidebarWidth: width });
      },
    }),
    {
      name: 'slack-ui-storage',
      storage: createJSONStorage(() => localforage),
    }
  )
);
