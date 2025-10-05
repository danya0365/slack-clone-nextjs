import { createClient } from "@/src/infrastructure/supabase/client";
import { Message, MessageReaction, MessageType } from "@/src/domain/entities/Message";
import type { MessageRepository } from "@/src/domain/repositories/MessageRepository";
import type { RealtimeChannel } from "@supabase/supabase-js";

type SupabaseClient = ReturnType<typeof createClient>;

export class SupabaseMessageRepository implements MessageRepository {
  private supabase: SupabaseClient;

  constructor(supabase?: SupabaseClient) {
    this.supabase = supabase || createClient();
  }

  async getMessagesByChannelId(
    channelId: string,
    limit = 50,
    offset = 0
  ): Promise<Message[]> {
    const { data, error } = await this.supabase
      .from("messages")
      .select("*")
      .eq("channel_id", channelId)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return (data || []).map(this.mapToMessage).reverse();
  }

  async getMessagesByConversationId(
    conversationId: string,
    limit = 50,
    offset = 0
  ): Promise<Message[]> {
    const { data, error } = await this.supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return (data || []).map(this.mapToMessage).reverse();
  }

  async getMessageById(messageId: string): Promise<Message | null> {
    const { data, error } = await this.supabase
      .from("messages")
      .select("*")
      .eq("id", messageId)
      .single();

    if (error) return null;
    return this.mapToMessage(data);
  }

  async createMessage(
    message: Omit<Message, "id" | "createdAt" | "updatedAt">
  ): Promise<Message> {
    const { data, error } = await this.supabase
      .from("messages")
      .insert({
        channel_id: message.channelId,
        conversation_id: message.conversationId,
        sender_id: message.senderId,
        content: message.content,
        message_type: message.messageType,
        parent_message_id: message.parentMessageId,
        is_edited: message.isEdited,
        is_deleted: message.isDeleted,
      })
      .select()
      .single();

    if (error) throw error;
    return this.mapToMessage(data);
  }

  async updateMessage(messageId: string, content: string): Promise<Message> {
    const { data, error } = await this.supabase
      .from("messages")
      .update({
        content,
        is_edited: true,
      })
      .eq("id", messageId)
      .select()
      .single();

    if (error) throw error;
    return this.mapToMessage(data);
  }

  async deleteMessage(messageId: string): Promise<void> {
    const { error } = await this.supabase
      .from("messages")
      .update({ is_deleted: true })
      .eq("id", messageId);

    if (error) throw error;
  }

  async getThreadMessages(parentMessageId: string): Promise<Message[]> {
    const { data, error } = await this.supabase
      .from("messages")
      .select("*")
      .eq("parent_message_id", parentMessageId)
      .order("created_at", { ascending: true });

    if (error) throw error;
    return (data || []).map(this.mapToMessage);
  }

  async addReaction(
    reaction: Omit<MessageReaction, "id" | "createdAt">
  ): Promise<MessageReaction> {
    const { data, error } = await this.supabase
      .from("message_reactions")
      .insert({
        message_id: reaction.messageId,
        user_id: reaction.userId,
        emoji: reaction.emoji,
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      messageId: data.message_id,
      userId: data.user_id,
      emoji: data.emoji,
      createdAt: new Date(data.created_at),
    };
  }

  async removeReaction(
    messageId: string,
    userId: string,
    emoji: string
  ): Promise<void> {
    const { error } = await this.supabase
      .from("message_reactions")
      .delete()
      .eq("message_id", messageId)
      .eq("user_id", userId)
      .eq("emoji", emoji);

    if (error) throw error;
  }

  subscribeToChannelMessages(
    channelId: string,
    callbacks: {
      onInsert?: (message: Message) => void;
      onUpdate?: (message: Message) => void;
      onDelete?: (messageId: string) => void;
    }
  ): RealtimeChannel {
    const channel = this.supabase
      .channel(`messages:channel:${channelId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `channel_id=eq.${channelId}`,
        },
        (payload) => {
          if (callbacks.onInsert) {
            callbacks.onInsert(this.mapToMessage(payload.new));
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "messages",
          filter: `channel_id=eq.${channelId}`,
        },
        (payload) => {
          if (callbacks.onUpdate) {
            callbacks.onUpdate(this.mapToMessage(payload.new));
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "messages",
          filter: `channel_id=eq.${channelId}`,
        },
        (payload) => {
          if (callbacks.onDelete) {
            callbacks.onDelete(payload.old.id as string);
          }
        }
      )
      .subscribe();

    return channel;
  }

  subscribeToConversationMessages(
    conversationId: string,
    callbacks: {
      onInsert?: (message: Message) => void;
      onUpdate?: (message: Message) => void;
      onDelete?: (messageId: string) => void;
    }
  ): RealtimeChannel {
    const channel = this.supabase
      .channel(`messages:conversation:${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          if (callbacks.onInsert) {
            callbacks.onInsert(this.mapToMessage(payload.new));
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          if (callbacks.onUpdate) {
            callbacks.onUpdate(this.mapToMessage(payload.new));
          }
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          if (callbacks.onDelete) {
            callbacks.onDelete(payload.old.id as string);
          }
        }
      )
      .subscribe();

    return channel;
  }

  private mapToMessage(data: Record<string, unknown>): Message {
    return {
      id: data.id as string,
      channelId: data.channel_id as string | undefined,
      conversationId: data.conversation_id as string | undefined,
      senderId: data.sender_id as string,
      content: data.content as string,
      messageType: data.message_type as MessageType,
      parentMessageId: data.parent_message_id as string | undefined,
      isEdited: data.is_edited as boolean,
      isDeleted: data.is_deleted as boolean,
      createdAt: new Date(data.created_at as string),
      updatedAt: new Date(data.updated_at as string),
    };
  }
}
