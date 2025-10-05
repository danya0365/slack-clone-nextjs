import { apiClient } from "./client";
import type { Channel, ChannelMember } from "@/src/domain/entities/Channel";
import type { ChannelRepository } from "@/src/domain/repositories/ChannelRepository";

export class ChannelApiService implements ChannelRepository {
  async getChannelsByWorkspaceId(workspaceId: string): Promise<Channel[]> {
    const response = await apiClient.get<Channel[]>(`/workspaces/${workspaceId}/channels`);
    return response.data;
  }

  async getChannelById(channelId: string): Promise<Channel | null> {
    try {
      const response = await apiClient.get<Channel>(`/channels/${channelId}`);
      return response.data;
    } catch {
      return null;
    }
  }

  async createChannel(channel: Omit<Channel, "id" | "createdAt" | "updatedAt">): Promise<Channel> {
    const response = await apiClient.post<Channel>("/channels", channel);
    return response.data;
  }

  async updateChannel(channelId: string, updates: Partial<Channel>): Promise<Channel> {
    const response = await apiClient.patch<Channel>(`/channels/${channelId}`, updates);
    return response.data;
  }

  async deleteChannel(channelId: string): Promise<void> {
    await apiClient.delete(`/channels/${channelId}`);
  }

  async getChannelMembers(channelId: string): Promise<ChannelMember[]> {
    const response = await apiClient.get<ChannelMember[]>(`/channels/${channelId}/members`);
    return response.data;
  }

  async addChannelMember(member: Omit<ChannelMember, "id" | "joinedAt">): Promise<ChannelMember> {
    const response = await apiClient.post<ChannelMember>(`/channels/${member.channelId}/members`, member);
    return response.data;
  }

  async removeChannelMember(channelId: string, userId: string): Promise<void> {
    await apiClient.delete(`/channels/${channelId}/members/${userId}`);
  }

  async updateLastReadAt(channelId: string, userId: string, timestamp: Date): Promise<void> {
    await apiClient.patch(`/channels/${channelId}/members/${userId}/read`, {
      lastReadAt: timestamp.toISOString(),
    });
  }
}
