import { createClient } from "@/src/infrastructure/supabase/client";
import type { Conversation } from "@/src/domain/entities/Conversation";
import type { ConversationRepository } from "@/src/domain/repositories/ConversationRepository";

type SupabaseClient = ReturnType<typeof createClient>;

export class SupabaseConversationRepository implements ConversationRepository {
  private supabase: SupabaseClient;

  constructor(supabase?: SupabaseClient) {
    this.supabase = supabase || createClient();
  }

  async getConversationsByUserId(userId: string): Promise<Conversation[]> {
    const { data, error } = await this.supabase
      .from("conversation_members")
      .select(`
        conversation_id,
        conversations (*)
      `)
      .eq("user_id", userId);

    if (error) throw error;

    return (data || [])
      .map((item) => item.conversations ? this.mapToConversation(item.conversations) : null)
      .filter((c): c is Conversation => c !== null);
  }

  async getConversationById(conversationId: string): Promise<Conversation | null> {
    const { data, error } = await this.supabase
      .from("conversations")
      .select("*")
      .eq("id", conversationId)
      .single();

    if (error) return null;
    return this.mapToConversation(data);
  }

  async getOrCreateDirectConversation(
    workspaceId: string,
    userId1: string,
    userId2: string
  ): Promise<Conversation> {
    // Check if conversation already exists between these two users
    const { data: existingConversations } = await this.supabase
      .from("conversation_members")
      .select(`
        conversation_id,
        conversations!inner (
          *,
          conversation_members!inner (user_id)
        )
      `)
      .eq("user_id", userId1);

    // Find a conversation where both users are members
    interface NestedConversation {
      workspace_id: string;
      conversation_members: Array<{ user_id: string }>;
    }
    
    const existing = existingConversations?.find((item: Record<string, unknown>) => {
      const conversation = item.conversations as NestedConversation;
      if (conversation.workspace_id !== workspaceId) return false;
      
      const memberIds = conversation.conversation_members.map((m) => m.user_id);
      return memberIds.includes(userId1) && memberIds.includes(userId2) && memberIds.length === 2;
    });

    if (existing) {
      return this.mapToConversation(existing.conversations);
    }

    // Create new conversation
    const { data: newConversation, error: createError } = await this.supabase
      .from("conversations")
      .insert({
        workspace_id: workspaceId,
      })
      .select()
      .single();

    if (createError) throw createError;

    // Add both users as members
    const { error: membersError } = await this.supabase
      .from("conversation_members")
      .insert([
        { conversation_id: newConversation.id, user_id: userId1 },
        { conversation_id: newConversation.id, user_id: userId2 },
      ]);

    if (membersError) throw membersError;

    return this.mapToConversation(newConversation);
  }

  async createConversation(
    conversation: Omit<Conversation, "id" | "createdAt" | "updatedAt">
  ): Promise<Conversation> {
    const { data, error } = await this.supabase
      .from("conversations")
      .insert({
        workspace_id: conversation.workspaceId,
      })
      .select()
      .single();

    if (error) throw error;

    // Add participants
    if (conversation.participants.length > 0) {
      const members = conversation.participants.map((userId) => ({
        conversation_id: data.id,
        user_id: userId,
      }));

      await this.supabase.from("conversation_members").insert(members);
    }

    return this.mapToConversation(data);
  }

  async deleteConversation(conversationId: string): Promise<void> {
    const { error } = await this.supabase
      .from("conversations")
      .delete()
      .eq("id", conversationId);

    if (error) throw error;
  }

  async getConversationMembers(conversationId: string): Promise<string[]> {
    const { data, error } = await this.supabase
      .from("conversation_members")
      .select("user_id")
      .eq("conversation_id", conversationId);

    if (error) throw error;
    return (data || []).map((item: { user_id: string }) => item.user_id);
  }

  async addConversationMember(conversationId: string, userId: string): Promise<void> {
    const { error } = await this.supabase
      .from("conversation_members")
      .insert({
        conversation_id: conversationId,
        user_id: userId,
      });

    if (error) throw error;
  }

  async removeConversationMember(conversationId: string, userId: string): Promise<void> {
    const { error } = await this.supabase
      .from("conversation_members")
      .delete()
      .eq("conversation_id", conversationId)
      .eq("user_id", userId);

    if (error) throw error;
  }

  async updateLastReadAt(conversationId: string, userId: string, timestamp: Date): Promise<void> {
    const { error } = await this.supabase
      .from("conversation_members")
      .update({ last_read_at: timestamp.toISOString() })
      .eq("conversation_id", conversationId)
      .eq("user_id", userId);

    if (error) throw error;
  }

  private mapToConversation(data: Record<string, unknown>): Conversation {
    return {
      id: data.id as string,
      workspaceId: data.workspace_id as string,
      participants: [], // Will be populated separately if needed
      createdAt: new Date(data.created_at as string),
      updatedAt: new Date(data.updated_at as string),
    };
  }
}
