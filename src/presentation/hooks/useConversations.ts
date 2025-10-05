"use client";

import { useState, useEffect } from "react";
import { SupabaseConversationRepository } from "@/src/infrastructure/repositories/SupabaseConversationRepository";
import { useSlackStore } from "@/src/store/slackStore";

const conversationRepo = new SupabaseConversationRepository();

export function useConversations() {
  const { currentUser, currentWorkspace, conversations, setConversations } = useSlackStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      loadConversations();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  const loadConversations = async () => {
    if (!currentUser) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await conversationRepo.getConversationsByUserId(currentUser.id);
      
      // Load participants for each conversation
      const conversationsWithParticipants = await Promise.all(
        data.map(async (conv) => {
          const participants = await conversationRepo.getConversationMembers(conv.id);
          return { ...conv, participants };
        })
      );
      
      setConversations(conversationsWithParticipants);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load conversations");
    } finally {
      setLoading(false);
    }
  };

  const getOrCreateDirectConversation = async (otherUserId: string) => {
    if (!currentUser || !currentWorkspace) {
      throw new Error("No user or workspace");
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const conversation = await conversationRepo.getOrCreateDirectConversation(
        currentWorkspace.id,
        currentUser.id,
        otherUserId
      );
      
      // Reload conversations to include the new one
      await loadConversations();
      
      return conversation;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to create conversation";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const deleteConversation = async (conversationId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await conversationRepo.deleteConversation(conversationId);
      setConversations(conversations.filter((c) => c.id !== conversationId));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to delete conversation";
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return {
    conversations,
    loading,
    error,
    loadConversations,
    getOrCreateDirectConversation,
    deleteConversation,
  };
}
