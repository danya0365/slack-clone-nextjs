import { Channel } from '@/src/domain/entities/Channel';
import { ChannelType } from '@/src/domain/value-objects/ChannelType';

/**
 * Mock channels data
 * Various channels across different workspaces
 */
export const mockChannels: Channel[] = [
  // TechCorp Thailand (ws-1) channels
  new Channel(
    'ch-1',
    'general',
    'ws-1',
    'user-1',
    ChannelType.PUBLIC,
    {
      description: 'Company-wide announcements and general discussion',
      topic: 'Welcome to TechCorp Thailand! 👋',
      memberIds: [
        'user-1',
        'user-2',
        'user-3',
        'user-4',
        'user-5',
        'user-6',
        'user-7',
        'user-8',
        'user-9',
        'user-10',
        'user-11',
        'user-13',
      ],
      isDefault: true,
    }
  ),
  new Channel(
    'ch-2',
    'random',
    'ws-1',
    'user-1',
    ChannelType.PUBLIC,
    {
      description: 'Random stuff, memes, and water cooler chat',
      topic: 'Share your thoughts, memes, and random stuff 🎲',
      memberIds: [
        'user-1',
        'user-2',
        'user-3',
        'user-5',
        'user-7',
        'user-9',
        'user-11',
      ],
    }
  ),
  new Channel(
    'ch-3',
    'development',
    'ws-1',
    'user-10',
    ChannelType.PUBLIC,
    {
      description: 'Development team discussion and code reviews',
      topic: 'Code, bugs, and deployments 💻',
      memberIds: ['user-3', 'user-5', 'user-6', 'user-9', 'user-10'],
    }
  ),
  new Channel(
    'ch-4',
    'design',
    'ws-1',
    'user-4',
    ChannelType.PUBLIC,
    {
      description: 'Design reviews, mockups, and creative discussions',
      topic: 'Pixel perfect designs 🎨',
      memberIds: ['user-4', 'user-2', 'user-5', 'user-7'],
    }
  ),
  new Channel(
    'ch-5',
    'leadership',
    'ws-1',
    'user-1',
    ChannelType.PRIVATE,
    {
      description: 'Private channel for company leadership',
      topic: 'Strategic discussions',
      memberIds: ['user-1', 'user-2', 'user-10'],
    }
  ),

  // Design Squad (ws-2) channels
  new Channel(
    'ch-6',
    'general',
    'ws-2',
    'user-4',
    ChannelType.PUBLIC,
    {
      description: 'Design squad general discussion',
      topic: 'Welcome designers! 🎨',
      memberIds: ['user-1', 'user-2', 'user-4', 'user-5', 'user-7', 'user-11', 'user-14'],
      isDefault: true,
    }
  ),
  new Channel(
    'ch-7',
    'inspiration',
    'ws-2',
    'user-4',
    ChannelType.PUBLIC,
    {
      description: 'Share design inspiration and trends',
      topic: 'Beautiful designs from around the web ✨',
      memberIds: ['user-1', 'user-4', 'user-7', 'user-11', 'user-14'],
    }
  ),

  // Dev Community (ws-3) channels
  new Channel(
    'ch-8',
    'general',
    'ws-3',
    'user-10',
    ChannelType.PUBLIC,
    {
      description: 'General developer discussions',
      topic: 'Code, coffee, and collaboration ☕',
      memberIds: ['user-1', 'user-3', 'user-5', 'user-6', 'user-8', 'user-9', 'user-10'],
      isDefault: true,
    }
  ),
  new Channel(
    'ch-9',
    'help',
    'ws-3',
    'user-10',
    ChannelType.PUBLIC,
    {
      description: 'Ask for help and help others',
      topic: 'No question is too small 🤝',
      memberIds: ['user-1', 'user-3', 'user-5', 'user-6', 'user-8', 'user-9', 'user-10'],
    }
  ),
];

/**
 * Get channel by ID
 */
export function getChannelById(channelId: string): Channel | undefined {
  return mockChannels.find(ch => ch.id === channelId);
}

/**
 * Get channels for workspace
 */
export function getChannelsForWorkspace(workspaceId: string): Channel[] {
  return mockChannels.filter(ch => ch.workspaceId === workspaceId);
}

/**
 * Get channels for user in workspace
 */
export function getChannelsForUser(
  workspaceId: string,
  userId: string
): Channel[] {
  return mockChannels.filter(
    ch => ch.workspaceId === workspaceId && ch.isMember(userId)
  );
}

/**
 * Get public channels in workspace
 */
export function getPublicChannels(workspaceId: string): Channel[] {
  return mockChannels.filter(
    ch => ch.workspaceId === workspaceId && ch.type === ChannelType.PUBLIC
  );
}
