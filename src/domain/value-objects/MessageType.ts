/**
 * Message type value object
 * Defines the different types of messages that can be sent
 */
export enum MessageType {
  TEXT = 'text',
  FILE = 'file',
  IMAGE = 'image',
  VIDEO = 'video',
  CODE = 'code',
  SYSTEM = 'system',
  POLL = 'poll',
}

export type MessageTypeValue = `${MessageType}`;
