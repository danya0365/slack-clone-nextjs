import { BaseEntity } from './base.entity';
import { ChannelType, ChannelTypeValue } from '../value-objects/ChannelType';

/**
 * Channel entity
 * Represents a channel (conversation room) in a workspace
 */
export class Channel extends BaseEntity {
  name: string;
  description?: string;
  type: ChannelTypeValue;
  workspaceId: string;
  creatorId: string;
  memberIds: string[];
  messageIds: string[];
  pinnedMessageIds: string[];
  isArchived: boolean;
  isDefault: boolean;
  topic?: string;

  constructor(
    id: string,
    name: string,
    workspaceId: string,
    creatorId: string,
    type: ChannelTypeValue = ChannelType.PUBLIC,
    options?: {
      description?: string;
      memberIds?: string[];
      messageIds?: string[];
      pinnedMessageIds?: string[];
      isArchived?: boolean;
      isDefault?: boolean;
      topic?: string;
    }
  ) {
    super(id);
    this.name = name;
    this.workspaceId = workspaceId;
    this.creatorId = creatorId;
    this.type = type;
    this.description = options?.description;
    this.memberIds = options?.memberIds || [creatorId];
    this.messageIds = options?.messageIds || [];
    this.pinnedMessageIds = options?.pinnedMessageIds || [];
    this.isArchived = options?.isArchived || false;
    this.isDefault = options?.isDefault || false;
    this.topic = options?.topic;
  }

  /**
   * Add a member to channel
   */
  addMember(userId: string): void {
    if (!this.memberIds.includes(userId)) {
      this.memberIds.push(userId);
      this.updatedAt = new Date();
    }
  }

  /**
   * Remove a member from channel
   */
  removeMember(userId: string): void {
    const index = this.memberIds.indexOf(userId);
    if (index > -1) {
      this.memberIds.splice(index, 1);
      this.updatedAt = new Date();
    }
  }

  /**
   * Add a message to channel
   */
  addMessage(messageId: string): void {
    this.messageIds.push(messageId);
    this.updatedAt = new Date();
  }

  /**
   * Pin a message
   */
  pinMessage(messageId: string): void {
    if (!this.pinnedMessageIds.includes(messageId)) {
      this.pinnedMessageIds.push(messageId);
      this.updatedAt = new Date();
    }
  }

  /**
   * Unpin a message
   */
  unpinMessage(messageId: string): void {
    const index = this.pinnedMessageIds.indexOf(messageId);
    if (index > -1) {
      this.pinnedMessageIds.splice(index, 1);
      this.updatedAt = new Date();
    }
  }

  /**
   * Archive the channel
   */
  archive(): void {
    this.isArchived = true;
    this.updatedAt = new Date();
  }

  /**
   * Unarchive the channel
   */
  unarchive(): void {
    this.isArchived = false;
    this.updatedAt = new Date();
  }

  /**
   * Check if user is member
   */
  isMember(userId: string): boolean {
    return this.memberIds.includes(userId);
  }

  /**
   * Check if channel is private
   */
  isPrivate(): boolean {
    return this.type === ChannelType.PRIVATE;
  }

  /**
   * Check if channel is public
   */
  isPublic(): boolean {
    return this.type === ChannelType.PUBLIC;
  }
}
