export interface Conversation {
  id: string;
  workspaceId: string;
  participants: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ConversationMember {
  id: string;
  conversationId: string;
  userId: string;
  joinedAt: Date;
  lastReadAt?: Date;
}
