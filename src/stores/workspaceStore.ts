import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localforage from 'localforage';
import { Workspace } from '@/src/domain/entities/Workspace';
import {
  getWorkspaceById,
  getWorkspacesForUser,
} from '@/src/infrastructure/datasources/mock';

/**
 * Workspace store state
 */
interface WorkspaceState {
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  loading: boolean;
}

/**
 * Workspace store actions
 */
interface WorkspaceActions {
  setWorkspaces: (workspaces: Workspace[]) => void;
  setActiveWorkspace: (workspace: Workspace | null) => void;
  switchWorkspace: (workspaceId: string) => void;
  loadWorkspacesForUser: (userId: string) => void;
  addWorkspace: (workspace: Workspace) => void;
}

/**
 * Workspace store
 * Manages workspace state and switching
 */
export const useWorkspaceStore = create<WorkspaceState & WorkspaceActions>()(
  persist(
    (set, get) => ({
      // State
      workspaces: [],
      activeWorkspace: null,
      loading: false,

      // Actions
      setWorkspaces: (workspaces) => {
        set({ workspaces });
      },

      setActiveWorkspace: (workspace) => {
        set({ activeWorkspace: workspace });
      },

      switchWorkspace: (workspaceId) => {
        const workspace = getWorkspaceById(workspaceId);
        if (workspace) {
          set({ activeWorkspace: workspace });
        }
      },

      loadWorkspacesForUser: (userId) => {
        set({ loading: true });
        try {
          const userWorkspaces = getWorkspacesForUser(userId);
          set({
            workspaces: userWorkspaces,
            activeWorkspace: userWorkspaces[0] || null,
            loading: false,
          });
        } catch (error) {
          console.error('Error loading workspaces:', error);
          set({ loading: false });
        }
      },

      addWorkspace: (workspace) => {
        const { workspaces } = get();
        set({ workspaces: [...workspaces, workspace] });
      },
    }),
    {
      name: 'slack-workspace-storage',
      storage: createJSONStorage(() => localforage),
      partialize: (state) => ({
        activeWorkspace: state.activeWorkspace,
      }),
    }
  )
);
