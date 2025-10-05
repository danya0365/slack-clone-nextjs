import { BaseEntity } from './base.entity';

/**
 * Thread entity
 * Represents a conversation thread (replies to a message)
 */
export class Thread extends BaseEntity {
  parentMessageId: string;
  channelId: string;
  replyMessageIds: string[];
  participantIds: string[];
  lastReplyAt?: Date;
  isActive: boolean;

  constructor(
    id: string,
    parentMessageId: string,
    channelId: string,
    options?: {
      replyMessageIds?: string[];
      participantIds?: string[];
      lastReplyAt?: Date;
      isActive?: boolean;
    }
  ) {
    super(id);
    this.parentMessageId = parentMessageId;
    this.channelId = channelId;
    this.replyMessageIds = options?.replyMessageIds || [];
    this.participantIds = options?.participantIds || [];
    this.lastReplyAt = options?.lastReplyAt;
    this.isActive = options?.isActive !== false;
  }

  /**
   * Add reply to thread
   */
  addReply(messageId: string, userId: string): void {
    this.replyMessageIds.push(messageId);
    
    if (!this.participantIds.includes(userId)) {
      this.participantIds.push(userId);
    }
    
    this.lastReplyAt = new Date();
    this.updatedAt = new Date();
  }

  /**
   * Get reply count
   */
  getReplyCount(): number {
    return this.replyMessageIds.length;
  }

  /**
   * Check if user is participant
   */
  isParticipant(userId: string): boolean {
    return this.participantIds.includes(userId);
  }

  /**
   * Close thread
   */
  close(): void {
    this.isActive = false;
    this.updatedAt = new Date();
  }

  /**
   * Reopen thread
   */
  reopen(): void {
    this.isActive = true;
    this.updatedAt = new Date();
  }
}
