import { BaseEntity } from './base.entity';

/**
 * DirectMessage entity
 * Represents a direct message conversation between users
 */
export class DirectMessage extends BaseEntity {
  participantIds: string[];
  messageIds: string[];
  workspaceId: string;
  lastMessageAt?: Date;
  isGroup: boolean;
  name?: string; // For group DMs

  constructor(
    id: string,
    participantIds: string[],
    workspaceId: string,
    options?: {
      messageIds?: string[];
      lastMessageAt?: Date;
      isGroup?: boolean;
      name?: string;
    }
  ) {
    super(id);
    this.participantIds = participantIds;
    this.workspaceId = workspaceId;
    this.messageIds = options?.messageIds || [];
    this.lastMessageAt = options?.lastMessageAt;
    this.isGroup = options?.isGroup || participantIds.length > 2;
    this.name = options?.name;
  }

  /**
   * Add message to DM
   */
  addMessage(messageId: string): void {
    this.messageIds.push(messageId);
    this.lastMessageAt = new Date();
    this.updatedAt = new Date();
  }

  /**
   * Add participant (for group DMs)
   */
  addParticipant(userId: string): void {
    if (!this.participantIds.includes(userId)) {
      this.participantIds.push(userId);
      this.isGroup = this.participantIds.length > 2;
      this.updatedAt = new Date();
    }
  }

  /**
   * Remove participant (for group DMs)
   */
  removeParticipant(userId: string): void {
    const index = this.participantIds.indexOf(userId);
    if (index > -1) {
      this.participantIds.splice(index, 1);
      this.isGroup = this.participantIds.length > 2;
      this.updatedAt = new Date();
    }
  }

  /**
   * Get other participant ID (for 1-on-1 DMs)
   */
  getOtherParticipantId(currentUserId: string): string | null {
    if (this.isGroup) {
      return null;
    }
    return this.participantIds.find(id => id !== currentUserId) || null;
  }

  /**
   * Check if user is participant
   */
  isParticipant(userId: string): boolean {
    return this.participantIds.includes(userId);
  }

  /**
   * Set group name
   */
  setName(name: string): void {
    this.name = name;
    this.updatedAt = new Date();
  }
}
