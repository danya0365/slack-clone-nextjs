"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/src/infrastructure/supabase/client";
import { useSlackStore } from "@/src/store/slackStore";

interface PresenceState {
  userId: string;
  status: "online" | "away" | "offline";
  lastSeen: string;
}

export function useRealtimePresence() {
  const { currentWorkspace, currentUser } = useSlackStore();
  const [onlineUsers, setOnlineUsers] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!currentWorkspace || !currentUser) return;

    const supabase = createClient();
    const channelName = `workspace:${currentWorkspace.id}:presence`;

    const presenceChannel = supabase.channel(channelName, {
      config: {
        presence: {
          key: currentUser.id,
        },
      },
    });

    presenceChannel
      .on("presence", { event: "sync" }, () => {
        const state = presenceChannel.presenceState<PresenceState>();
        const users = new Set<string>();
        
        Object.values(state).forEach((presences) => {
          presences.forEach((presence) => {
            if (presence.status === "online") {
              users.add(presence.userId);
            }
          });
        });
        
        setOnlineUsers(users);
      })
      .on("presence", { event: "join" }, ({ newPresences }) => {
        newPresences.forEach((presence) => {
          const presenceData = presence as unknown as PresenceState;
          if (presenceData.status === "online") {
            setOnlineUsers((prev) => new Set([...prev, presenceData.userId]));
          }
        });
      })
      .on("presence", { event: "leave" }, ({ leftPresences }) => {
        leftPresences.forEach((presence) => {
          const presenceData = presence as unknown as PresenceState;
          setOnlineUsers((prev) => {
            const newSet = new Set(prev);
            newSet.delete(presenceData.userId);
            return newSet;
          });
        });
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await presenceChannel.track({
            userId: currentUser.id,
            status: "online",
            lastSeen: new Date().toISOString(),
          });
        }
      });

    // Update presence every 30 seconds to keep connection alive
    const intervalId = setInterval(async () => {
      await presenceChannel.track({
        userId: currentUser.id,
        status: "online",
        lastSeen: new Date().toISOString(),
      });
    }, 30000);

    return () => {
      clearInterval(intervalId);
      presenceChannel.unsubscribe();
    };
  }, [currentWorkspace, currentUser]);

  return {
    onlineUsers,
    isUserOnline: (userId: string) => onlineUsers.has(userId),
  };
}
