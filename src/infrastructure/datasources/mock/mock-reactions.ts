import { Reaction } from '@/src/domain/entities/Reaction';

/**
 * Mock reactions data
 * Emoji reactions to messages
 */
export const mockReactions: Reaction[] = [
  // Reactions to msg-1
  new Reaction('react-1', '👍', 'msg-1', 'user-2', 'ch-1'),
  new Reaction('react-2', '🎉', 'msg-1', 'user-3', 'ch-1'),
  new Reaction('react-3', '👍', 'msg-1', 'user-4', 'ch-1'),
  new Reaction('react-4', '❤️', 'msg-1', 'user-5', 'ch-1'),

  // Reactions to msg-3
  new Reaction('react-5', '😍', 'msg-3', 'user-4', 'ch-1'),
  new Reaction('react-6', '😍', 'msg-3', 'user-7', 'ch-1'),

  // Reactions to msg-4
  new Reaction('react-7', '👍', 'msg-4', 'user-5', 'ch-1'),
  new Reaction('react-8', '📅', 'msg-4', 'user-3', 'ch-1'),

  // Reactions to msg-8
  new Reaction('react-9', '🎉', 'msg-8', 'user-5', 'ch-2'),
  new Reaction('react-10', '🍻', 'msg-8', 'user-7', 'ch-2'),
  new Reaction('react-11', '🎉', 'msg-8', 'user-9', 'ch-2'),

  // Reactions to msg-11
  new Reaction('react-12', '💯', 'msg-11', 'user-3', 'ch-3'),
  new Reaction('react-13', '👏', 'msg-11', 'user-10', 'ch-3'),

  // Reactions to msg-13
  new Reaction('react-14', '✅', 'msg-13', 'user-3', 'ch-3'),
  new Reaction('react-15', '✅', 'msg-13', 'user-5', 'ch-3'),
  new Reaction('react-16', '🚀', 'msg-13', 'user-10', 'ch-3'),

  // Reactions to msg-15
  new Reaction('react-17', '🎨', 'msg-15', 'user-2', 'ch-4'),
  new Reaction('react-18', '👀', 'msg-15', 'user-5', 'ch-4'),
  new Reaction('react-19', '❤️', 'msg-15', 'user-7', 'ch-4'),
];

/**
 * Get reactions for message
 */
export function getReactionsForMessage(messageId: string): Reaction[] {
  return mockReactions.filter(reaction => reaction.messageId === messageId);
}

/**
 * Get reaction by ID
 */
export function getReactionById(reactionId: string): Reaction | undefined {
  return mockReactions.find(reaction => reaction.id === reactionId);
}

/**
 * Group reactions by emoji for a message
 */
export function getGroupedReactions(messageId: string): Map<string, Reaction[]> {
  const reactions = getReactionsForMessage(messageId);
  const grouped = new Map<string, Reaction[]>();

  reactions.forEach(reaction => {
    const existing = grouped.get(reaction.emoji) || [];
    existing.push(reaction);
    grouped.set(reaction.emoji, existing);
  });

  return grouped;
}

/**
 * Get reaction count by emoji for a message
 */
export function getReactionCounts(
  messageId: string
): { emoji: string; count: number; userIds: string[] }[] {
  const grouped = getGroupedReactions(messageId);
  const counts: { emoji: string; count: number; userIds: string[] }[] = [];

  grouped.forEach((reactions, emoji) => {
    counts.push({
      emoji,
      count: reactions.length,
      userIds: reactions.map(r => r.userId),
    });
  });

  return counts.sort((a, b) => b.count - a.count);
}
