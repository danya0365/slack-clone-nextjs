import type { Message, MessageReaction } from "../entities/Message";
import type { RealtimeChannel } from "@supabase/supabase-js";

export interface MessageRepository {
  getMessagesByChannelId(channelId: string, limit?: number, offset?: number): Promise<Message[]>;
  getMessagesByConversationId(conversationId: string, limit?: number, offset?: number): Promise<Message[]>;
  getMessageById(messageId: string): Promise<Message | null>;
  createMessage(message: Omit<Message, "id" | "createdAt" | "updatedAt">): Promise<Message>;
  updateMessage(messageId: string, content: string): Promise<Message>;
  deleteMessage(messageId: string): Promise<void>;
  
  getThreadMessages(parentMessageId: string): Promise<Message[]>;
  
  addReaction(reaction: Omit<MessageReaction, "id" | "createdAt">): Promise<MessageReaction>;
  removeReaction(messageId: string, userId: string, emoji: string): Promise<void>;
  
  // Real-time methods
  subscribeToChannelMessages(
    channelId: string,
    callbacks: {
      onInsert?: (message: Message) => void;
      onUpdate?: (message: Message) => void;
      onDelete?: (messageId: string) => void;
    }
  ): RealtimeChannel;
  
  subscribeToConversationMessages(
    conversationId: string,
    callbacks: {
      onInsert?: (message: Message) => void;
      onUpdate?: (message: Message) => void;
      onDelete?: (messageId: string) => void;
    }
  ): RealtimeChannel;
}
