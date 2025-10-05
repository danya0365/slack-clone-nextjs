"use client";

import { useState, useEffect } from "react";
import { SupabaseWorkspaceRepository } from "@/src/infrastructure/repositories/SupabaseWorkspaceRepository";
import { useSlackStore } from "@/src/store/slackStore";
import type { Workspace } from "@/src/domain/entities/Workspace";

const workspaceRepo = new SupabaseWorkspaceRepository();

export function useWorkspaces() {
  const { currentUser, workspaces, setWorkspaces, setCurrentWorkspace } = useSlackStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      loadWorkspaces();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  const loadWorkspaces = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await workspaceRepo.getWorkspacesByUserId(currentUser.id);
      setWorkspaces(data);
      
      // Set first workspace as current if none selected
      if (data.length > 0 && !useSlackStore.getState().currentWorkspace) {
        setCurrentWorkspace(data[0]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load workspaces");
    } finally {
      setLoading(false);
    }
  };

  const createWorkspace = async (data: {
    name: string;
    slug: string;
    iconUrl?: string;
  }) => {
    if (!currentUser) throw new Error("No user logged in");
    
    setLoading(true);
    setError(null);
    
    try {
      const workspace = await workspaceRepo.createWorkspace({
        ...data,
        ownerId: currentUser.id,
      });
      
      setWorkspaces([...workspaces, workspace]);
      setCurrentWorkspace(workspace);
      
      return workspace;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to create workspace";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const updateWorkspace = async (workspaceId: string, updates: Partial<Workspace>) => {
    setLoading(true);
    setError(null);
    
    try {
      const updated = await workspaceRepo.updateWorkspace(workspaceId, updates);
      setWorkspaces(workspaces.map((w) => (w.id === workspaceId ? updated : w)));
      return updated;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to update workspace";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const deleteWorkspace = async (workspaceId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await workspaceRepo.deleteWorkspace(workspaceId);
      setWorkspaces(workspaces.filter((w) => w.id !== workspaceId));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to delete workspace";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return {
    workspaces,
    loading,
    error,
    loadWorkspaces,
    createWorkspace,
    updateWorkspace,
    deleteWorkspace,
  };
}
