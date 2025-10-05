export interface Conversation {
  id: string;
  workspaceId: string;
  participants: string[];
  createdAt: Date;
  updatedAt: Date;
  lastMessageAt?: Date;
}

export interface ConversationMember {
  id: string;
  conversationId: string;
  userId: string;
  lastReadAt?: Date;
}
