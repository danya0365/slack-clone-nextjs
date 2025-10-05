import { DirectMessage } from '@/src/domain/entities/DirectMessage';
import { Message } from '@/src/domain/entities/Message';
import { MessageType } from '@/src/domain/value-objects/MessageType';

/**
 * Mock direct messages data
 * DM conversations between users
 */
export const mockDirectMessages: DirectMessage[] = [
  // 1-on-1 DMs
  new DirectMessage('dm-1', ['user-1', 'user-2'], 'ws-1', {
    messageIds: ['dm-msg-1', 'dm-msg-2', 'dm-msg-3'],
    lastMessageAt: new Date('2025-01-05T14:30:00'),
    isGroup: false,
  }),
  new DirectMessage('dm-2', ['user-3', 'user-5'], 'ws-1', {
    messageIds: ['dm-msg-4', 'dm-msg-5', 'dm-msg-6', 'dm-msg-7'],
    lastMessageAt: new Date('2025-01-05T15:45:00'),
    isGroup: false,
  }),
  new DirectMessage('dm-3', ['user-4', 'user-7'], 'ws-1', {
    messageIds: ['dm-msg-8', 'dm-msg-9'],
    lastMessageAt: new Date('2025-01-05T12:20:00'),
    isGroup: false,
  }),

  // Group DMs
  new DirectMessage(
    'dm-4',
    ['user-1', 'user-2', 'user-10'],
    'ws-1',
    {
      messageIds: ['dm-msg-10', 'dm-msg-11'],
      lastMessageAt: new Date('2025-01-05T16:00:00'),
      isGroup: true,
      name: 'Leadership Team',
    }
  ),
  new DirectMessage(
    'dm-5',
    ['user-3', 'user-5', 'user-6'],
    'ws-1',
    {
      messageIds: ['dm-msg-12', 'dm-msg-13', 'dm-msg-14'],
      lastMessageAt: new Date('2025-01-05T13:15:00'),
      isGroup: true,
      name: 'Dev Team',
    }
  ),

  // Design Squad (ws-2) DMs
  new DirectMessage('dm-6', ['user-1', 'user-4'], 'ws-2', {
    messageIds: ['dm-msg-15'],
    lastMessageAt: new Date('2025-01-05T11:00:00'),
    isGroup: false,
  }),

  // Dev Community (ws-3) DMs
  new DirectMessage('dm-7', ['user-1', 'user-10'], 'ws-3', {
    messageIds: ['dm-msg-16'],
    lastMessageAt: new Date('2025-01-05T10:00:00'),
    isGroup: false,
  }),
  new DirectMessage('dm-8', ['user-1', 'user-3'], 'ws-3', {
    messageIds: ['dm-msg-17'],
    lastMessageAt: new Date('2025-01-05T09:30:00'),
    isGroup: false,
  }),
];

/**
 * Mock DM messages
 */
export const mockDMMessages: Message[] = [
  // DM between user-1 and user-2
  new Message(
    'dm-msg-1',
    'Hey Sarah, do you have a moment to discuss the Q1 strategy?',
    'user-1',
    'dm-1',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-2',
    'Sure! I can hop on a call in 10 minutes.',
    'user-2',
    'dm-1',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-3',
    "Perfect! I'll send you the calendar invite.",
    'user-1',
    'dm-1',
    MessageType.TEXT
  ),

  // DM between user-3 and user-5
  new Message(
    'dm-msg-4',
    'Hey Nat, can you help me with this TypeScript error?',
    'user-3',
    'dm-2',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-5',
    "Sure! What's the error message?",
    'user-5',
    'dm-2',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-6',
    "```typescript\nType 'string | undefined' is not assignable to type 'string'\n```",
    'user-3',
    'dm-2',
    MessageType.CODE
  ),
  new Message(
    'dm-msg-7',
    'Ah, you need to add a null check or use optional chaining. Try using `value?.toString()` or add a type guard.',
    'user-5',
    'dm-2',
    MessageType.TEXT
  ),

  // DM between user-4 and user-7
  new Message(
    'dm-msg-8',
    'Love the new mockups you shared in #design! 🎨',
    'user-7',
    'dm-3',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-9',
    'Thanks Pim! Your feedback really helped shape the final version.',
    'user-4',
    'dm-3',
    MessageType.TEXT
  ),

  // Group DM - Leadership Team
  new Message(
    'dm-msg-10',
    'Team meeting moved to 3 PM today. Hope that works for everyone!',
    'user-1',
    'dm-4',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-11',
    'Works for me! See you then.',
    'user-10',
    'dm-4',
    MessageType.TEXT
  ),

  // Group DM - Dev Team
  new Message(
    'dm-msg-12',
    "Quick sync on the deployment schedule?",
    'user-6',
    'dm-5',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-13',
    "I'm free now. What's the plan?",
    'user-3',
    'dm-5',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-14',
    "Let's aim for Friday evening deployment. Low traffic period.",
    'user-6',
    'dm-5',
    MessageType.TEXT
  ),

  // ws-2 DMs
  new Message(
    'dm-msg-15',
    'Hey! Love the design work on the new project! 🎨',
    'user-1',
    'dm-6',
    MessageType.TEXT
  ),

  // ws-3 DMs
  new Message(
    'dm-msg-16',
    'Welcome to Dev Community! 👋',
    'user-10',
    'dm-7',
    MessageType.TEXT
  ),
  new Message(
    'dm-msg-17',
    'Thanks for joining the community!',
    'user-3',
    'dm-8',
    MessageType.TEXT
  ),
];

/**
 * Get DM by ID
 */
export function getDirectMessageById(dmId: string): DirectMessage | undefined {
  return mockDirectMessages.find(dm => dm.id === dmId);
}

/**
 * Get DMs for user in workspace
 */
export function getDirectMessagesForUser(
  workspaceId: string,
  userId: string
): DirectMessage[] {
  return mockDirectMessages.filter(
    dm => dm.workspaceId === workspaceId && dm.isParticipant(userId)
  );
}

/**
 * Get messages for DM
 */
export function getMessagesForDM(dmId: string): Message[] {
  return mockDMMessages
    .filter(msg => msg.channelId === dmId)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}

/**
 * Find DM between users
 */
export function findDMBetweenUsers(
  workspaceId: string,
  userIds: string[]
): DirectMessage | undefined {
  return mockDirectMessages.find(dm => {
    if (dm.workspaceId !== workspaceId) return false;
    if (dm.participantIds.length !== userIds.length) return false;
    return userIds.every(id => dm.participantIds.includes(id));
  });
}
