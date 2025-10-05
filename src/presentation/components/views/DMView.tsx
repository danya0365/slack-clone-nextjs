'use client';

import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/src/stores/authStore';
import { useWorkspaceStore } from '@/src/stores/workspaceStore';
import { useChannelStore } from '@/src/stores/channelStore';
import { useMessageStore } from '@/src/stores/messageStore';
import { useUIStore } from '@/src/stores/uiStore';
import { Sidebar } from '../organisms/Sidebar';
import { TopNavigation } from '../organisms/TopNavigation';
import { MessageList } from '../organisms/MessageList';
import { ThreadPanel } from '../organisms/ThreadPanel';
import { MessageComposer } from '../molecules/MessageComposer';
import { Spinner } from '../atoms/Spinner';
import {
  mockUsers,
  mockWorkspaces,
  getChannelsForUser,
  getDirectMessagesForUser,
  findDMBetweenUsers,
  getMessagesForDM,
  getThreadReplies,
  getReactionCounts,
} from '@/src/infrastructure/datasources/mock';
import { UserStatus } from '@/src/domain/value-objects/UserStatus';

export interface DMViewProps {
  workspaceId: string;
  otherUserId: string;
}

/**
 * DMView component
 * Main view for direct message conversations
 */
export function DMView({ workspaceId, otherUserId }: DMViewProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Stores
  const { currentUser, login } = useAuthStore();
  const { workspaces, activeWorkspace, setWorkspaces, setActiveWorkspace } = useWorkspaceStore();
  const { channels, directMessages, setChannels, setDirectMessages } = useChannelStore();
  const { messages, selectedThreadMessageId, setSelectedThreadMessage } = useMessageStore();
  const { isThreadPanelOpen, setThreadPanelOpen } = useUIStore();

  // Reset initialization when workspace or user changes
  useEffect(() => {
    setIsInitialized(false);
  }, [workspaceId, otherUserId]);

  // Auto-login first user for demo
  useEffect(() => {
    if (!currentUser) {
      login('user-1');
    }
  }, [currentUser, login]);

  // Load workspaces
  useEffect(() => {
    if (workspaces.length === 0) {
      setWorkspaces(mockWorkspaces);
    }
  }, [workspaces.length, setWorkspaces]);

  // Set active workspace
  useEffect(() => {
    const workspace = mockWorkspaces.find(w => w.id === workspaceId);
    if (workspace && (!activeWorkspace || activeWorkspace.id !== workspace.id)) {
      setActiveWorkspace(workspace);
    }
  }, [workspaceId, activeWorkspace, setActiveWorkspace]);

  // Load channels and DMs for user when user is logged in or workspace changes
  useEffect(() => {
    if (currentUser) {
      const userChannels = getChannelsForUser(workspaceId, currentUser.id);
      const userDMs = getDirectMessagesForUser(workspaceId, currentUser.id);
      setChannels(userChannels);
      setDirectMessages(userDMs);
    }
  }, [currentUser, workspaceId, setChannels, setDirectMessages]);

  // Mark as initialized when all data is ready
  useEffect(() => {
    if (currentUser && activeWorkspace && channels.length > 0) {
      setIsInitialized(true);
    }
  }, [currentUser, activeWorkspace, channels.length]);

  // Handlers
  const handleWorkspaceChange = (newWorkspaceId: string) => {
    const workspace = mockWorkspaces.find(w => w.id === newWorkspaceId);
    if (workspace && currentUser) {
      setActiveWorkspace(workspace);
      // Get first channel of the new workspace
      const workspaceChannels = getChannelsForUser(newWorkspaceId, currentUser.id);
      const firstChannel = workspaceChannels[0];
      if (firstChannel) {
        window.location.href = `/workspace/${newWorkspaceId}/channel/${firstChannel.id}`;
      }
    }
  };

  const handleChannelClick = (channelId: string) => {
    window.location.href = `/workspace/${workspaceId}/channel/${channelId}`;
  };

  const handleDmClick = (userId: string) => {
    window.location.href = `/workspace/${workspaceId}/dm/${userId}`;
  };

  const handleSendMessage = (content: string) => {
    console.log('Send DM message:', content);
    // In a real app, add message to store and sync with backend
  };

  const handleThreadClick = (messageId: string) => {
    setSelectedThreadMessage(messageId);
    setThreadPanelOpen(true);
  };

  const handleSendThreadReply = (content: string) => {
    console.log('Send thread reply:', content);
    // In a real app, add reply to thread
  };

  // Loading state
  if (!isInitialized || !currentUser || !activeWorkspace) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner size="xl" />
      </div>
    );
  }

  // Find the other user
  const otherUser = mockUsers.find(u => u.id === otherUserId);
  if (!otherUser) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">User not found</p>
        </div>
      </div>
    );
  }

  // Prepare data for components
  const sidebarChannels = channels.map(ch => ({
    id: ch.id,
    name: ch.name,
    isPrivate: ch.isPrivate(),
    unreadCount: 0,
    hasUnreadMentions: false,
  }));

  const sidebarDMs = directMessages.map(dm => {
    const dmOtherUserId = dm.getOtherParticipantId(currentUser.id);
    const dmOtherUser = mockUsers.find(u => u.id === dmOtherUserId);
    return {
      id: dmOtherUserId || dm.id,
      name: dmOtherUser?.name || 'Unknown',
      avatar: dmOtherUser?.avatar,
      status: (dmOtherUser?.status || UserStatus.OFFLINE) as 'online' | 'away' | 'busy' | 'offline',
      statusMessage: dmOtherUser?.statusMessage,
    };
  });

  // Get DM conversation between users
  const dmConversation = findDMBetweenUsers(workspaceId, [currentUser.id, otherUserId]);
  const dmMessages = dmConversation ? getMessagesForDM(dmConversation.id) : [];

  // If no messages found, create some sample messages for demo
  const messageListMessages = dmMessages.length > 0 ? dmMessages.map(msg => {
    const author = mockUsers.find(u => u.id === msg.userId);
    const reactionCounts = getReactionCounts(msg.id);
    
    return {
      id: msg.id,
      content: msg.content,
      author: {
        id: msg.userId,
        name: author?.name || 'Unknown',
        avatar: author?.avatar,
      },
      timestamp: msg.createdAt,
      isEdited: msg.isEdited,
      reactions: reactionCounts,
      threadInfo: msg.hasThreads() ? {
        replyCount: msg.threadCount,
        lastReplyTime: msg.lastThreadReplyAt || msg.createdAt,
        participants: [],
      } : undefined,
    };
  }) : [
    // Sample messages if no DM conversation exists
    {
      id: 'sample-1',
      content: `Hi ${otherUser.name}! 👋`,
      author: {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
      },
      timestamp: new Date(Date.now() - 3600000),
      isEdited: false,
      reactions: [],
    },
    {
      id: 'sample-2',
      content: `Hey ${currentUser.name}! How can I help you?`,
      author: {
        id: otherUser.id,
        name: otherUser.name,
        avatar: otherUser.avatar,
      },
      timestamp: new Date(Date.now() - 1800000),
      isEdited: false,
      reactions: [],
    },
    {
      id: 'sample-3',
      content: 'Just wanted to check in on the project status. How are things going?',
      author: {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
      },
      timestamp: new Date(Date.now() - 900000),
      isEdited: false,
      reactions: [],
    },
    {
      id: 'sample-4',
      content: "Everything is on track! We should be able to deliver by the end of the week. I'll send you an update later today.",
      author: {
        id: otherUser.id,
        name: otherUser.name,
        avatar: otherUser.avatar,
      },
      timestamp: new Date(Date.now() - 300000),
      isEdited: false,
      reactions: [],
    },
  ];

  // Thread data
  const selectedMessage = selectedThreadMessageId 
    ? messages.find(m => m.id === selectedThreadMessageId)
    : null;
  
  const threadReplies = selectedMessage 
    ? getThreadReplies(selectedMessage.id).map(reply => {
        const author = mockUsers.find(u => u.id === reply.userId);
        const reactionCounts = getReactionCounts(reply.id);
        return {
          id: reply.id,
          content: reply.content,
          author: {
            id: reply.userId,
            name: author?.name || 'Unknown',
            avatar: author?.avatar,
          },
          timestamp: reply.createdAt,
          isEdited: reply.isEdited,
          reactions: reactionCounts,
        };
      })
    : [];

  const parentMessageForThread = selectedMessage ? {
    id: selectedMessage.id,
    content: selectedMessage.content,
    author: {
      id: selectedMessage.userId,
      name: mockUsers.find(u => u.id === selectedMessage.userId)?.name || 'Unknown',
      avatar: mockUsers.find(u => u.id === selectedMessage.userId)?.avatar,
    },
    timestamp: selectedMessage.createdAt,
    isEdited: selectedMessage.isEdited,
    reactions: getReactionCounts(selectedMessage.id),
  } : null;

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar
        workspaces={mockWorkspaces.map(w => ({
          id: w.id,
          name: w.name,
          icon: w.icon,
        }))}
        activeWorkspace={{
          id: activeWorkspace.id,
          name: activeWorkspace.name,
          icon: activeWorkspace.icon,
        }}
        channels={sidebarChannels}
        directMessages={sidebarDMs}
        activeDmUserId={otherUserId}
        currentUserId={currentUser.id}
        onWorkspaceChange={handleWorkspaceChange}
        onChannelClick={handleChannelClick}
        onDmClick={handleDmClick}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navigation */}
        <TopNavigation
          title={otherUser.name}
          subtitle={otherUser.statusMessage || otherUser.email}
          currentUser={{
            id: currentUser.id,
            name: currentUser.name,
            avatar: currentUser.avatar,
            status: currentUser.status as 'online' | 'away' | 'busy' | 'offline',
          }}
        />

        {/* Message area */}
        <div className="flex-1 flex flex-col overflow-hidden bg-white dark:bg-gray-900">
          <MessageList
            messages={messageListMessages}
            currentUserId={currentUser.id}
            onThreadClick={handleThreadClick}
            className="flex-1"
          />

          {/* Message composer */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <MessageComposer
              placeholder={`Message ${otherUser.name}`}
              onSend={handleSendMessage}
            />
          </div>
        </div>
      </div>

      {/* Thread panel */}
      {parentMessageForThread && (
        <ThreadPanel
          parentMessage={parentMessageForThread}
          replies={threadReplies}
          currentUserId={currentUser.id}
          isOpen={isThreadPanelOpen}
          onClose={() => setThreadPanelOpen(false)}
          onSendReply={handleSendThreadReply}
        />
      )}
    </div>
  );
}
