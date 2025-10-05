import { Thread } from '@/src/domain/entities/Thread';

/**
 * Mock threads data
 * Thread conversations for messages with replies
 */
export const mockThreads: Thread[] = [
  new Thread('thread-1', 'msg-1', 'ch-1', {
    replyMessageIds: ['msg-21', 'msg-22', 'msg-23'],
    participantIds: ['user-1', 'user-4', 'user-3'],
    lastReplyAt: new Date('2025-01-05T10:30:00'),
    isActive: true,
  }),
  new Thread('thread-2', 'msg-6', 'ch-2', {
    replyMessageIds: ['msg-24', 'msg-25'],
    participantIds: ['user-7', 'user-9'],
    lastReplyAt: new Date('2025-01-05T09:15:00'),
    isActive: true,
  }),
  new Thread('thread-3', 'msg-9', 'ch-3', {
    replyMessageIds: ['msg-26', 'msg-27', 'msg-28', 'msg-29'],
    participantIds: ['user-3', 'user-5', 'user-10'],
    lastReplyAt: new Date('2025-01-05T11:45:00'),
    isActive: true,
  }),
];

/**
 * Get thread by ID
 */
export function getThreadById(threadId: string): Thread | undefined {
  return mockThreads.find(thread => thread.id === threadId);
}

/**
 * Get thread by parent message ID
 */
export function getThreadByMessageId(messageId: string): Thread | undefined {
  return mockThreads.find(thread => thread.parentMessageId === messageId);
}

/**
 * Get threads for channel
 */
export function getThreadsForChannel(channelId: string): Thread[] {
  return mockThreads.filter(thread => thread.channelId === channelId);
}

/**
 * Get active threads for user
 */
export function getActiveThreadsForUser(userId: string): Thread[] {
  return mockThreads.filter(
    thread => thread.isActive && thread.isParticipant(userId)
  );
}
