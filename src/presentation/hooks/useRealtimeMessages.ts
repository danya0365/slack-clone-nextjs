"use client";

import { useEffect } from "react";
import { createClient } from "@/src/infrastructure/supabase/client";
import { useSlackStore } from "@/src/store/slackStore";
import { MessageType, type Message } from "@/src/domain/entities/Message";

export function useRealtimeMessages() {
  const { 
    currentChannel, 
    currentConversation, 
    addMessage, 
    updateMessage,
    deleteMessage 
  } = useSlackStore();

  useEffect(() => {
    const supabase = createClient();
    const channelId = currentChannel?.id;
    const conversationId = currentConversation?.id;

    if (!channelId && !conversationId) return;
    
    const subscriptionName = channelId 
      ? `messages:channel:${channelId}` 
      : `messages:conversation:${conversationId}`;
    
    const filter = channelId 
      ? `channel_id=eq.${channelId}` 
      : `conversation_id=eq.${conversationId}`;

    const subscription = supabase
      .channel(subscriptionName)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter,
        },
        (payload) => {
          const newMessage: Message = {
            id: payload.new.id as string,
            senderId: payload.new.sender_id as string,
            content: payload.new.content as string,
            messageType: (payload.new.message_type as MessageType) || MessageType.TEXT,
            channelId: payload.new.channel_id as string | undefined,
            conversationId: payload.new.conversation_id as string | undefined,
            parentMessageId: payload.new.parent_message_id as string | undefined,
            isEdited: payload.new.is_edited as boolean,
            isDeleted: payload.new.is_deleted as boolean,
            createdAt: new Date(payload.new.created_at as string),
            updatedAt: new Date(payload.new.updated_at as string),
          };
          addMessage(newMessage);
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "messages",
          filter,
        },
        (payload) => {
          updateMessage(payload.new.id as string, {
            content: payload.new.content as string,
            isEdited: payload.new.is_edited as boolean,
            isDeleted: payload.new.is_deleted as boolean,
            updatedAt: new Date(payload.new.updated_at as string),
          });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "messages",
          filter,
        },
        (payload) => {
          deleteMessage(payload.old.id as string);
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [currentChannel, currentConversation, addMessage, updateMessage, deleteMessage]);
}
