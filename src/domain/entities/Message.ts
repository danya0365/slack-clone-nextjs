import { BaseEntity } from './base.entity';
import { MessageType, MessageTypeValue } from '../value-objects/MessageType';

/**
 * Message entity
 * Represents a message in a channel or direct message
 */
export class Message extends BaseEntity {
  content: string;
  userId: string;
  channelId: string;
  type: MessageTypeValue;
  threadId?: string;
  parentMessageId?: string;
  reactionIds: string[];
  mentionedUserIds: string[];
  attachments: MessageAttachment[];
  isEdited: boolean;
  isDeleted: boolean;
  isPinned: boolean;
  threadCount: number;
  lastThreadReplyAt?: Date;

  constructor(
    id: string,
    content: string,
    userId: string,
    channelId: string,
    type: MessageTypeValue = MessageType.TEXT,
    options?: {
      threadId?: string;
      parentMessageId?: string;
      reactionIds?: string[];
      mentionedUserIds?: string[];
      attachments?: MessageAttachment[];
      isEdited?: boolean;
      isDeleted?: boolean;
      isPinned?: boolean;
      threadCount?: number;
      lastThreadReplyAt?: Date;
    }
  ) {
    super(id);
    this.content = content;
    this.userId = userId;
    this.channelId = channelId;
    this.type = type;
    this.threadId = options?.threadId;
    this.parentMessageId = options?.parentMessageId;
    this.reactionIds = options?.reactionIds || [];
    this.mentionedUserIds = options?.mentionedUserIds || [];
    this.attachments = options?.attachments || [];
    this.isEdited = options?.isEdited || false;
    this.isDeleted = options?.isDeleted || false;
    this.isPinned = options?.isPinned || false;
    this.threadCount = options?.threadCount || 0;
    this.lastThreadReplyAt = options?.lastThreadReplyAt;
  }

  /**
   * Edit message content
   */
  edit(content: string): void {
    this.content = content;
    this.isEdited = true;
    this.updatedAt = new Date();
  }

  /**
   * Delete message
   */
  delete(): void {
    this.isDeleted = true;
    this.content = '[Message deleted]';
    this.updatedAt = new Date();
  }

  /**
   * Add reaction
   */
  addReaction(reactionId: string): void {
    if (!this.reactionIds.includes(reactionId)) {
      this.reactionIds.push(reactionId);
      this.updatedAt = new Date();
    }
  }

  /**
   * Remove reaction
   */
  removeReaction(reactionId: string): void {
    const index = this.reactionIds.indexOf(reactionId);
    if (index > -1) {
      this.reactionIds.splice(index, 1);
      this.updatedAt = new Date();
    }
  }

  /**
   * Add attachment
   */
  addAttachment(attachment: MessageAttachment): void {
    this.attachments.push(attachment);
    this.updatedAt = new Date();
  }

  /**
   * Pin message
   */
  pin(): void {
    this.isPinned = true;
    this.updatedAt = new Date();
  }

  /**
   * Unpin message
   */
  unpin(): void {
    this.isPinned = false;
    this.updatedAt = new Date();
  }

  /**
   * Increment thread count
   */
  incrementThreadCount(): void {
    this.threadCount += 1;
    this.lastThreadReplyAt = new Date();
    this.updatedAt = new Date();
  }

  /**
   * Check if message is in a thread
   */
  isThreadReply(): boolean {
    return this.parentMessageId !== undefined;
  }

  /**
   * Check if message has threads
   */
  hasThreads(): boolean {
    return this.threadCount > 0;
  }
}

/**
 * Message attachment interface
 */
export interface MessageAttachment {
  id: string;
  type: 'file' | 'image' | 'video' | 'link';
  url: string;
  name: string;
  size?: number;
  mimeType?: string;
  thumbnail?: string;
}
