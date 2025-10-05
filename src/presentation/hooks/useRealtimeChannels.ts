"use client";

import { useEffect } from "react";
import { createClient } from "@/src/infrastructure/supabase/client";
import { useSlackStore } from "@/src/store/slackStore";
import type { Channel } from "@/src/domain/entities/Channel";

export function useRealtimeChannels() {
  const { currentWorkspace, setChannels, channels } = useSlackStore();

  useEffect(() => {
    if (!currentWorkspace) return;

    const supabase = createClient();
    const workspaceId = currentWorkspace.id;

    const subscription = supabase
      .channel(`channels:workspace:${workspaceId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "channels",
          filter: `workspace_id=eq.${workspaceId}`,
        },
        (payload) => {
          const newChannel: Channel = {
            id: payload.new.id as string,
            workspaceId: payload.new.workspace_id as string,
            name: payload.new.name as string,
            description: payload.new.description as string | undefined,
            isPrivate: payload.new.is_private as boolean,
            createdBy: payload.new.created_by as string,
            createdAt: new Date(payload.new.created_at as string),
            updatedAt: new Date(payload.new.updated_at as string),
          };
          setChannels([...channels, newChannel]);
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "channels",
          filter: `workspace_id=eq.${workspaceId}`,
        },
        (payload) => {
          const updatedChannel: Channel = {
            id: payload.new.id as string,
            workspaceId: payload.new.workspace_id as string,
            name: payload.new.name as string,
            description: payload.new.description as string | undefined,
            isPrivate: payload.new.is_private as boolean,
            createdBy: payload.new.created_by as string,
            createdAt: new Date(payload.new.created_at as string),
            updatedAt: new Date(payload.new.updated_at as string),
          };
          setChannels(
            channels.map((c) => (c.id === updatedChannel.id ? updatedChannel : c))
          );
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "channels",
          filter: `workspace_id=eq.${workspaceId}`,
        },
        (payload) => {
          setChannels(channels.filter((c) => c.id !== (payload.old.id as string)));
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [currentWorkspace, channels, setChannels]);
}
