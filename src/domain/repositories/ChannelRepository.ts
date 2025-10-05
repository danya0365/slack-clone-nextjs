import type { Channel, ChannelMember } from "../entities/Channel";

export interface ChannelRepository {
  getChannelsByWorkspaceId(workspaceId: string): Promise<Channel[]>;
  getChannelById(channelId: string): Promise<Channel | null>;
  createChannel(channel: Omit<Channel, "id" | "createdAt" | "updatedAt">): Promise<Channel>;
  updateChannel(channelId: string, updates: Partial<Channel>): Promise<Channel>;
  deleteChannel(channelId: string): Promise<void>;
  
  getChannelMembers(channelId: string): Promise<ChannelMember[]>;
  addChannelMember(member: Omit<ChannelMember, "id" | "joinedAt">): Promise<ChannelMember>;
  removeChannelMember(channelId: string, userId: string): Promise<void>;
  updateLastReadAt(channelId: string, userId: string, timestamp: Date): Promise<void>;
}
