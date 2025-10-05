"use client";

import { useState, useEffect } from "react";
import { SupabaseMessageRepository } from "@/src/infrastructure/repositories/SupabaseMessageRepository";
import { MessageType } from "@/src/domain/entities/Message";
import { useSlackStore } from "@/src/store/slackStore";

const messageRepo = new SupabaseMessageRepository();

export function useMessages() {
  const { currentUser, currentChannel, currentConversation, messages, setMessages, addMessage } = useSlackStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentChannel) {
      loadChannelMessages(currentChannel.id);
    } else if (currentConversation) {
      loadConversationMessages(currentConversation.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentChannel, currentConversation]);

  const loadChannelMessages = async (channelId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await messageRepo.getMessagesByChannelId(channelId);
      setMessages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const loadConversationMessages = async (conversationId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await messageRepo.getMessagesByConversationId(conversationId);
      setMessages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (content: string, _files?: File[]) => {
    if (!currentUser) throw new Error("No user logged in");
    
    setLoading(true);
    setError(null);
    
    try {
      const message = await messageRepo.createMessage({
        channelId: currentChannel?.id,
        conversationId: currentConversation?.id,
        senderId: currentUser.id,
        content,
        messageType: MessageType.TEXT,
        isEdited: false,
        isDeleted: false,
      });
      
      addMessage(message);
      return message;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to send message";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const updateMessage = async (messageId: string, content: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const updated = await messageRepo.updateMessage(messageId, content);
      setMessages(messages.map((m) => (m.id === messageId ? updated : m)));
      return updated;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to update message";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (messageId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await messageRepo.deleteMessage(messageId);
      setMessages(messages.map((m) => 
        m.id === messageId ? { ...m, isDeleted: true } : m
      ));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to delete message";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const addReaction = async (messageId: string, emoji: string) => {
    if (!currentUser) throw new Error("No user logged in");
    
    try {
      await messageRepo.addReaction({
        messageId,
        userId: currentUser.id,
        emoji,
      });
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : "Failed to add reaction");
    }
  };

  const removeReaction = async (messageId: string, emoji: string) => {
    if (!currentUser) throw new Error("No user logged in");
    
    try {
      await messageRepo.removeReaction(messageId, currentUser.id, emoji);
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : "Failed to remove reaction");
    }
  };

  return {
    messages,
    loading,
    error,
    loadChannelMessages,
    loadConversationMessages,
    sendMessage,
    updateMessage,
    deleteMessage,
    addReaction,
    removeReaction,
  };
}
