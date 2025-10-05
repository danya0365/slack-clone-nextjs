import { BaseEntity } from './base.entity';

/**
 * Reaction entity
 * Represents an emoji reaction to a message
 */
export class Reaction extends BaseEntity {
  emoji: string;
  messageId: string;
  userId: string;
  channelId: string;

  constructor(
    id: string,
    emoji: string,
    messageId: string,
    userId: string,
    channelId: string
  ) {
    super(id);
    this.emoji = emoji;
    this.messageId = messageId;
    this.userId = userId;
    this.channelId = channelId;
  }

  /**
   * Get emoji name without colons
   */
  getEmojiName(): string {
    return this.emoji.replace(/:/g, '');
  }

  /**
   * Check if reaction is from specific user
   */
  isFromUser(userId: string): boolean {
    return this.userId === userId;
  }
}
