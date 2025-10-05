export interface Message {
  id: string;
  channelId?: string;
  conversationId?: string;
  senderId: string;
  content: string;
  messageType: MessageType;
  parentMessageId?: string;
  attachments?: MessageAttachment[];
  reactions?: MessageReaction[];
  createdAt: Date;
  updatedAt: Date;
  isEdited: boolean;
  isDeleted: boolean;
}

export enum MessageType {
  TEXT = "text",
  FILE = "file",
  IMAGE = "image",
  SYSTEM = "system",
}

export interface MessageAttachment {
  id: string;
  messageId: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  thumbnailUrl?: string;
}

export interface MessageReaction {
  id: string;
  messageId: string;
  userId: string;
  emoji: string;
  createdAt: Date;
}

export interface Thread {
  parentMessageId: string;
  messageCount: number;
  lastReplyAt: Date;
  participants: string[];
}
