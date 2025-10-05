import { BaseEntity } from './base.entity';

/**
 * Workspace entity
 * Represents a workspace (team) in the application
 */
export class Workspace extends BaseEntity {
  name: string;
  icon?: string;
  description?: string;
  ownerId: string;
  memberIds: string[];
  channelIds: string[];
  isPublic: boolean;
  allowGuestAccess: boolean;

  constructor(
    id: string,
    name: string,
    ownerId: string,
    options?: {
      icon?: string;
      description?: string;
      memberIds?: string[];
      channelIds?: string[];
      isPublic?: boolean;
      allowGuestAccess?: boolean;
    }
  ) {
    super(id);
    this.name = name;
    this.ownerId = ownerId;
    this.icon = options?.icon;
    this.description = options?.description;
    this.memberIds = options?.memberIds || [ownerId];
    this.channelIds = options?.channelIds || [];
    this.isPublic = options?.isPublic || false;
    this.allowGuestAccess = options?.allowGuestAccess || false;
  }

  /**
   * Add a member to workspace
   */
  addMember(userId: string): void {
    if (!this.memberIds.includes(userId)) {
      this.memberIds.push(userId);
      this.updatedAt = new Date();
    }
  }

  /**
   * Remove a member from workspace
   */
  removeMember(userId: string): void {
    const index = this.memberIds.indexOf(userId);
    if (index > -1) {
      this.memberIds.splice(index, 1);
      this.updatedAt = new Date();
    }
  }

  /**
   * Add a channel to workspace
   */
  addChannel(channelId: string): void {
    if (!this.channelIds.includes(channelId)) {
      this.channelIds.push(channelId);
      this.updatedAt = new Date();
    }
  }

  /**
   * Check if user is member
   */
  isMember(userId: string): boolean {
    return this.memberIds.includes(userId);
  }

  /**
   * Check if user is owner
   */
  isOwner(userId: string): boolean {
    return this.ownerId === userId;
  }
}
