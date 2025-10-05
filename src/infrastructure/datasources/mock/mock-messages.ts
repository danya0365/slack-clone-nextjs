import { Message } from '@/src/domain/entities/Message';
import { MessageType } from '@/src/domain/value-objects/MessageType';

/**
 * Mock messages data
 * Realistic conversation messages across different channels
 */
export const mockMessages: Message[] = [
  // General channel (ch-1) messages
  new Message(
    'msg-1',
    'Hey everyone! Welcome to our new Slack workspace 🎉',
    'user-1',
    'ch-1',
    MessageType.TEXT,
    {
      threadCount: 3,
      lastThreadReplyAt: new Date('2025-01-05T10:30:00'),
    }
  ),
  new Message(
    'msg-2',
    'Thanks @Somchai! Excited to be here!',
    'user-2',
    'ch-1',
    MessageType.TEXT,
    {
      mentionedUserIds: ['user-1'],
    }
  ),
  new Message(
    'msg-3',
    'This looks great! Love the clean interface 😍',
    'user-5',
    'ch-1',
    MessageType.TEXT
  ),
  new Message(
    'msg-4',
    "Don't forget our team meeting at 2 PM today!",
    'user-2',
    'ch-1',
    MessageType.TEXT,
    {
      isPinned: true,
    }
  ),
  new Message(
    'msg-5',
    'Quick question - what time is the meeting in EST?',
    'user-10',
    'ch-1',
    MessageType.TEXT
  ),

  // Random channel (ch-2) messages
  new Message(
    'msg-6',
    'Anyone up for coffee? ☕',
    'user-7',
    'ch-2',
    MessageType.TEXT,
    {
      threadCount: 2,
    }
  ),
  new Message(
    'msg-7',
    'Check out this cool new design tool I found: https://figma.com',
    'user-4',
    'ch-2',
    MessageType.TEXT
  ),
  new Message(
    'msg-8',
    "It's Friday! 🎉 Any plans for the weekend?",
    'user-11',
    'ch-2',
    MessageType.TEXT,
    {
      threadCount: 5,
    }
  ),

  // Development channel (ch-3) messages
  new Message(
    'msg-9',
    'Just pushed the latest changes to the main branch. Please review when you get a chance.',
    'user-3',
    'ch-3',
    MessageType.TEXT,
    {
      threadCount: 4,
    }
  ),
  new Message(
    'msg-10',
    'Found a bug in the user authentication flow. Working on a fix now.',
    'user-5',
    'ch-3',
    MessageType.TEXT
  ),
  new Message(
    'msg-11',
    '```typescript\nconst handleLogin = async (email: string, password: string) => {\n  // Fixed authentication logic\n  return await supabase.auth.signIn({ email, password });\n}\n```',
    'user-5',
    'ch-3',
    MessageType.CODE,
    {
      threadCount: 2,
    }
  ),
  new Message(
    'msg-12',
    'Great work @Nat! The fix looks solid 👍',
    'user-3',
    'ch-3',
    MessageType.TEXT,
    {
      mentionedUserIds: ['user-5'],
    }
  ),
  new Message(
    'msg-13',
    'CI/CD pipeline is green again! All tests passing ✅',
    'user-6',
    'ch-3',
    MessageType.TEXT
  ),
  new Message(
    'msg-14',
    '@Krit can you review the PR for the new dashboard feature?',
    'user-10',
    'ch-3',
    MessageType.TEXT,
    {
      mentionedUserIds: ['user-3'],
    }
  ),

  // Design channel (ch-4) messages
  new Message(
    'msg-15',
    'New mockups are ready! Take a look and let me know your thoughts.',
    'user-4',
    'ch-4',
    MessageType.TEXT,
    {
      threadCount: 6,
    }
  ),
  new Message(
    'msg-16',
    'Love the color scheme! Very modern and clean 🎨',
    'user-7',
    'ch-4',
    MessageType.TEXT
  ),
  new Message(
    'msg-17',
    'Should we use Kanit or Inter font for the headings?',
    'user-4',
    'ch-4',
    MessageType.TEXT,
    {
      threadCount: 3,
    }
  ),
  new Message(
    'msg-18',
    'I vote for Kanit! It looks better with our Thai content.',
    'user-5',
    'ch-4',
    MessageType.TEXT
  ),

  // Leadership channel (ch-5) messages
  new Message(
    'msg-19',
    'Q1 results are looking very promising. Revenue up 25%!',
    'user-1',
    'ch-5',
    MessageType.TEXT
  ),
  new Message(
    'msg-20',
    'Excellent! Should we plan a team celebration?',
    'user-2',
    'ch-5',
    MessageType.TEXT
  ),

  // Thread replies (replies to msg-1)
  new Message(
    'msg-21',
    'Looking forward to collaborating with everyone!',
    'user-4',
    'ch-1',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-1',
      threadId: 'thread-1',
    }
  ),
  new Message(
    'msg-22',
    'Same here! This is going to be great 🚀',
    'user-3',
    'ch-1',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-1',
      threadId: 'thread-1',
    }
  ),
  new Message(
    'msg-23',
    'If anyone needs help getting started, feel free to reach out!',
    'user-1',
    'ch-1',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-1',
      threadId: 'thread-1',
    }
  ),

  // Thread replies (replies to msg-6)
  new Message(
    'msg-24',
    "I'm in! Give me 10 minutes",
    'user-9',
    'ch-2',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-6',
      threadId: 'thread-2',
    }
  ),
  new Message(
    'msg-25',
    'Meet at the usual spot?',
    'user-7',
    'ch-2',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-6',
      threadId: 'thread-2',
    }
  ),

  // Thread replies (replies to msg-9)
  new Message(
    'msg-26',
    'Checking it out now. Initial look is good!',
    'user-5',
    'ch-3',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-9',
      threadId: 'thread-3',
    }
  ),
  new Message(
    'msg-27',
    'Left a few comments on the PR. Overall LGTM ✅',
    'user-10',
    'ch-3',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-9',
      threadId: 'thread-3',
    }
  ),
  new Message(
    'msg-28',
    'Thanks for the quick review! Will address the comments.',
    'user-3',
    'ch-3',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-9',
      threadId: 'thread-3',
    }
  ),
  new Message(
    'msg-29',
    'Updated and ready to merge 🎉',
    'user-3',
    'ch-3',
    MessageType.TEXT,
    {
      parentMessageId: 'msg-9',
      threadId: 'thread-3',
    }
  ),

  // More recent messages
  new Message(
    'msg-30',
    'Good morning team! ☀️',
    'user-13',
    'ch-1',
    MessageType.TEXT
  ),
  new Message(
    'msg-31',
    'Morning! Ready to tackle this week 💪',
    'user-5',
    'ch-1',
    MessageType.TEXT
  ),
];

/**
 * Get message by ID
 */
export function getMessageById(messageId: string): Message | undefined {
  return mockMessages.find(msg => msg.id === messageId);
}

/**
 * Get messages for channel
 */
export function getMessagesForChannel(channelId: string): Message[] {
  return mockMessages
    .filter(msg => msg.channelId === channelId && !msg.parentMessageId)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}

/**
 * Get thread replies for message
 */
export function getThreadReplies(messageId: string): Message[] {
  return mockMessages
    .filter(msg => msg.parentMessageId === messageId)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
}

/**
 * Get pinned messages for channel
 */
export function getPinnedMessages(channelId: string): Message[] {
  return mockMessages.filter(
    msg => msg.channelId === channelId && msg.isPinned
  );
}
