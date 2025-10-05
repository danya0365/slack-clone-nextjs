import type { Conversation } from "../entities/Conversation";

export interface ConversationRepository {
  getConversationsByUserId(userId: string): Promise<Conversation[]>;
  getConversationById(conversationId: string): Promise<Conversation | null>;
  getOrCreateDirectConversation(workspaceId: string, userId1: string, userId2: string): Promise<Conversation>;
  createConversation(conversation: Omit<Conversation, "id" | "createdAt" | "updatedAt">): Promise<Conversation>;
  deleteConversation(conversationId: string): Promise<void>;
  
  getConversationMembers(conversationId: string): Promise<string[]>;
  addConversationMember(conversationId: string, userId: string): Promise<void>;
  removeConversationMember(conversationId: string, userId: string): Promise<void>;
  updateLastReadAt(conversationId: string, userId: string, timestamp: Date): Promise<void>;
}
