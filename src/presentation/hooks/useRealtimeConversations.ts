"use client";

import { useEffect } from "react";
import { createClient } from "@/src/infrastructure/supabase/client";
import { useSlackStore } from "@/src/store/slackStore";
import type { Conversation } from "@/src/domain/entities/DirectMessage";

export function useRealtimeConversations() {
  const { currentUser, conversations, setConversations } = useSlackStore();

  useEffect(() => {
    if (!currentUser) return;

    const supabase = createClient();
    const userId = currentUser.id;

    // Subscribe to conversations where the user is a participant
    const subscription = supabase
      .channel(`conversations:user:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "conversation_members",
          filter: `user_id=eq.${userId}`,
        },
        async (payload) => {
          // Fetch the full conversation details
          const { data: conversationData } = await supabase
            .from("conversations")
            .select("*")
            .eq("id", payload.new.conversation_id)
            .single();

          if (conversationData) {
            // Fetch participants
            const { data: membersData } = await supabase
              .from("conversation_members")
              .select("user_id")
              .eq("conversation_id", conversationData.id);

            const newConversation: Conversation = {
              id: conversationData.id,
              workspaceId: conversationData.workspace_id,
              participants: membersData?.map((m: { user_id: string }) => m.user_id) || [],
              createdAt: new Date(conversationData.created_at),
              updatedAt: new Date(conversationData.updated_at),
              lastMessageAt: conversationData.last_message_at
                ? new Date(conversationData.last_message_at)
                : undefined,
            };
            setConversations([...conversations, newConversation]);
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "conversation_members",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setConversations(
            conversations.filter((c) => c.id !== (payload.old.conversation_id as string))
          );
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [currentUser, conversations, setConversations]);
}
