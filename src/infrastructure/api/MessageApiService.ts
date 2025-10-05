import { apiClient } from "./client";
import type { Message, MessageReaction } from "@/src/domain/entities/Message";
import type { MessageRepository } from "@/src/domain/repositories/MessageRepository";

export class MessageApiService implements MessageRepository {
  async getMessagesByChannelId(channelId: string, limit = 50, offset = 0): Promise<Message[]> {
    const response = await apiClient.get<Message[]>(`/channels/${channelId}/messages`, {
      params: { limit, offset },
    });
    return response.data;
  }

  async getMessagesByConversationId(conversationId: string, limit = 50, offset = 0): Promise<Message[]> {
    const response = await apiClient.get<Message[]>(`/conversations/${conversationId}/messages`, {
      params: { limit, offset },
    });
    return response.data;
  }

  async getMessageById(messageId: string): Promise<Message | null> {
    try {
      const response = await apiClient.get<Message>(`/messages/${messageId}`);
      return response.data;
    } catch {
      return null;
    }
  }

  async createMessage(message: Omit<Message, "id" | "createdAt" | "updatedAt">): Promise<Message> {
    const response = await apiClient.post<Message>("/messages", message);
    return response.data;
  }

  async updateMessage(messageId: string, content: string): Promise<Message> {
    const response = await apiClient.patch<Message>(`/messages/${messageId}`, {
      content,
      isEdited: true,
    });
    return response.data;
  }

  async deleteMessage(messageId: string): Promise<void> {
    await apiClient.delete(`/messages/${messageId}`);
  }

  async getThreadMessages(parentMessageId: string): Promise<Message[]> {
    const response = await apiClient.get<Message[]>(`/messages/${parentMessageId}/thread`);
    return response.data;
  }

  async addReaction(reaction: Omit<MessageReaction, "id" | "createdAt">): Promise<MessageReaction> {
    const response = await apiClient.post<MessageReaction>(
      `/messages/${reaction.messageId}/reactions`,
      reaction
    );
    return response.data;
  }

  async removeReaction(messageId: string, userId: string, emoji: string): Promise<void> {
    await apiClient.delete(`/messages/${messageId}/reactions`, {
      params: { userId, emoji },
    });
  }
}
