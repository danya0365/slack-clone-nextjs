"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { createClient } from "@/src/infrastructure/supabase/client";
import { useSlackStore } from "@/src/store/slackStore";

interface TypingUser {
  userId: string;
  userName: string;
  timestamp: number;
}

export function useTypingIndicator() {
  const { currentChannel, currentConversation, currentUser } = useSlackStore();
  const [typingUsers, setTypingUsers] = useState<Map<string, TypingUser>>(new Map());
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const getChannelId = useCallback(() => {
    if (currentChannel) return `channel:${currentChannel.id}`;
    if (currentConversation) return `conversation:${currentConversation.id}`;
    return null;
  }, [currentChannel, currentConversation]);

  useEffect(() => {
    const channelId = getChannelId();
    if (!channelId || !currentUser) return;

    const supabase = createClient();
    const channelName = `typing:${channelId}`;

    const typingChannel = supabase.channel(channelName);

    typingChannel
      .on("broadcast", { event: "typing" }, ({ payload }) => {
        if (payload.userId === currentUser.id) return;

        setTypingUsers((prev) => {
          const newMap = new Map(prev);
          newMap.set(payload.userId, {
            userId: payload.userId,
            userName: payload.userName,
            timestamp: Date.now(),
          });
          return newMap;
        });

        // Remove typing indicator after 3 seconds
        setTimeout(() => {
          setTypingUsers((prev) => {
            const newMap = new Map(prev);
            const user = newMap.get(payload.userId);
            if (user && Date.now() - user.timestamp >= 3000) {
              newMap.delete(payload.userId);
            }
            return newMap;
          });
        }, 3000);
      })
      .subscribe();

    return () => {
      typingChannel.unsubscribe();
    };
  }, [currentChannel, currentConversation, currentUser]);

  // Debounced function to send typing event
  const sendTypingEvent = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const channelId = getChannelId();
    if (!channelId || !currentUser) return;

    const supabase = createClient();
    const channelName = `typing:${channelId}`;

    supabase.channel(channelName).send({
      type: "broadcast",
      event: "typing",
      payload: {
        userId: currentUser.id,
        userName: currentUser.displayName,
      },
    });

    // Debounce: only send again after 300ms of no typing
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
    }, 300);
  }, [currentChannel, currentConversation, currentUser, getChannelId]);

  const getTypingUsersText = (): string => {
    const users = Array.from(typingUsers.values());
    if (users.length === 0) return "";
    if (users.length === 1) return `${users[0].userName} กำลังพิมพ์...`;
    if (users.length === 2) return `${users[0].userName} และ ${users[1].userName} กำลังพิมพ์...`;
    return `${users[0].userName} และคนอื่นๆ กำลังพิมพ์...`;
  };

  return {
    typingUsers: Array.from(typingUsers.values()),
    sendTypingEvent,
    getTypingUsersText,
  };
}
