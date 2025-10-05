/**
 * Mock data index
 * Centralized export for all mock data
 */

// Users
export {
  mockUsers,
  getUserById,
  getUsersByIds,
  getOnlineUsers,
} from './mock-users';

// Workspaces
export {
  mockWorkspaces,
  getWorkspaceById,
  getWorkspacesForUser,
} from './mock-workspaces';

// Channels
export {
  mockChannels,
  getChannelById,
  getChannelsForWorkspace,
  getChannelsForUser,
  getPublicChannels,
} from './mock-channels';

// Messages
export {
  mockMessages,
  getMessageById,
  getMessagesForChannel,
  getThreadReplies,
  getPinnedMessages,
} from './mock-messages';

// Threads
export {
  mockThreads,
  getThreadById,
  getThreadByMessageId,
  getThreadsForChannel,
  getActiveThreadsForUser,
} from './mock-threads';

// Reactions
export {
  mockReactions,
  getReactionsForMessage,
  getReactionById,
  getGroupedReactions,
  getReactionCounts,
} from './mock-reactions';

// Direct Messages
export {
  mockDirectMessages,
  mockDMMessages,
  getDirectMessageById,
  getDirectMessagesForUser,
  getMessagesForDM,
  findDMBetweenUsers,
} from './mock-direct-messages';
