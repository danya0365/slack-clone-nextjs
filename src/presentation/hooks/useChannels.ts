"use client";

import { useState, useEffect } from "react";
import { SupabaseChannelRepository } from "@/src/infrastructure/repositories/SupabaseChannelRepository";
import { useSlackStore } from "@/src/store/slackStore";
import type { Channel } from "@/src/domain/entities/Channel";

const channelRepo = new SupabaseChannelRepository();

export function useChannels() {
  const { currentUser, currentWorkspace, channels, setChannels } = useSlackStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentWorkspace) {
      loadChannels();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentWorkspace]);

  const loadChannels = async () => {
    if (!currentWorkspace) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await channelRepo.getChannelsByWorkspaceId(currentWorkspace.id);
      setChannels(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load channels");
    } finally {
      setLoading(false);
    }
  };

  const createChannel = async (data: {
    name: string;
    description?: string;
    isPrivate: boolean;
  }) => {
    if (!currentUser || !currentWorkspace) {
      throw new Error("No user or workspace");
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const channel = await channelRepo.createChannel({
        ...data,
        workspaceId: currentWorkspace.id,
        createdBy: currentUser.id,
      });
      
      setChannels([...channels, channel]);
      return channel;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to create channel";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const updateChannel = async (channelId: string, updates: Partial<Channel>) => {
    setLoading(true);
    setError(null);
    
    try {
      const updated = await channelRepo.updateChannel(channelId, updates);
      setChannels(channels.map((c) => (c.id === channelId ? updated : c)));
      return updated;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to update channel";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const deleteChannel = async (channelId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await channelRepo.deleteChannel(channelId);
      setChannels(channels.filter((c) => c.id !== channelId));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to delete channel";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return {
    channels,
    loading,
    error,
    loadChannels,
    createChannel,
    updateChannel,
    deleteChannel,
  };
}
