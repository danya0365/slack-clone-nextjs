import { createClient } from "@/src/infrastructure/supabase/client";
import type { Channel, ChannelMember, ChannelRole } from "@/src/domain/entities/Channel";
import type { ChannelRepository } from "@/src/domain/repositories/ChannelRepository";

type SupabaseClient = ReturnType<typeof createClient>;

export class SupabaseChannelRepository implements ChannelRepository {
  private supabase: SupabaseClient;

  constructor(supabase?: SupabaseClient) {
    this.supabase = supabase || createClient();
  }

  async getChannelsByWorkspaceId(workspaceId: string): Promise<Channel[]> {
    const { data, error } = await this.supabase
      .from("channels")
      .select("*")
      .eq("workspace_id", workspaceId)
      .order("created_at", { ascending: true });

    if (error) throw error;
    return (data || []).map(this.mapToChannel);
  }

  async getChannelById(channelId: string): Promise<Channel | null> {
    const { data, error } = await this.supabase
      .from("channels")
      .select("*")
      .eq("id", channelId)
      .single();

    if (error) return null;
    return this.mapToChannel(data);
  }

  async createChannel(
    channel: Omit<Channel, "id" | "createdAt" | "updatedAt">
  ): Promise<Channel> {
    const { data, error } = await this.supabase
      .from("channels")
      .insert({
        workspace_id: channel.workspaceId,
        name: channel.name,
        description: channel.description,
        is_private: channel.isPrivate,
        created_by: channel.createdBy,
      })
      .select()
      .single();

    if (error) throw error;
    return this.mapToChannel(data);
  }

  async updateChannel(
    channelId: string,
    updates: Partial<Channel>
  ): Promise<Channel> {
    const { data, error } = await this.supabase
      .from("channels")
      .update({
        name: updates.name,
        description: updates.description,
        is_private: updates.isPrivate,
      })
      .eq("id", channelId)
      .select()
      .single();

    if (error) throw error;
    return this.mapToChannel(data);
  }

  async deleteChannel(channelId: string): Promise<void> {
    const { error } = await this.supabase
      .from("channels")
      .delete()
      .eq("id", channelId);

    if (error) throw error;
  }

  async getChannelMembers(channelId: string): Promise<ChannelMember[]> {
    const { data, error } = await this.supabase
      .from("channel_members")
      .select("*")
      .eq("channel_id", channelId);

    if (error) throw error;

    return (data || []).map((item) => ({
      id: item.id,
      channelId: item.channel_id,
      userId: item.user_id,
      role: item.role as ChannelRole,
      joinedAt: new Date(item.joined_at),
      lastReadAt: item.last_read_at ? new Date(item.last_read_at) : undefined,
    }));
  }

  async addChannelMember(
    member: Omit<ChannelMember, "id" | "joinedAt">
  ): Promise<ChannelMember> {
    const { data, error } = await this.supabase
      .from("channel_members")
      .insert({
        channel_id: member.channelId,
        user_id: member.userId,
        role: member.role || "member",
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      channelId: data.channel_id,
      userId: data.user_id,
      role: data.role as ChannelRole,
      joinedAt: new Date(data.joined_at),
      lastReadAt: data.last_read_at ? new Date(data.last_read_at) : undefined,
    };
  }

  async removeChannelMember(channelId: string, userId: string): Promise<void> {
    const { error } = await this.supabase
      .from("channel_members")
      .delete()
      .eq("channel_id", channelId)
      .eq("user_id", userId);

    if (error) throw error;
  }

  async updateLastReadAt(
    channelId: string,
    userId: string,
    timestamp: Date
  ): Promise<void> {
    const { error } = await this.supabase
      .from("channel_members")
      .update({ last_read_at: timestamp.toISOString() })
      .eq("channel_id", channelId)
      .eq("user_id", userId);

    if (error) throw error;
  }

  private mapToChannel(data: Record<string, unknown>): Channel {
    return {
      id: data.id as string,
      workspaceId: data.workspace_id as string,
      name: data.name as string,
      description: data.description as string | undefined,
      isPrivate: data.is_private as boolean,
      createdBy: data.created_by as string,
      createdAt: new Date(data.created_at as string),
      updatedAt: new Date(data.updated_at as string),
    };
  }
}
