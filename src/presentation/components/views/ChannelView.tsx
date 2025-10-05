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
  getThreadReplies,
  getReactionCounts,
} from '@/src/infrastructure/datasources/mock';
import { UserStatus } from '@/src/domain/value-objects/UserStatus';

export interface ChannelViewProps {
  workspaceId: string;
  channelId: string;
}

/**
 * ChannelView component
 * Main view for channel conversations
 */
export function ChannelView({ workspaceId, channelId }: ChannelViewProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Stores
  const { currentUser, login } = useAuthStore();
  const { workspaces, activeWorkspace, setWorkspaces, setActiveWorkspace } = useWorkspaceStore();
  const { channels, activeChannel, directMessages, setChannels, setDirectMessages, setActiveChannel } = useChannelStore();
  const { messages, selectedThreadMessageId, loadMessagesForChannel, setSelectedThreadMessage } = useMessageStore();
  const { isThreadPanelOpen, setThreadPanelOpen } = useUIStore();

  // Reset initialization when workspace or channel changes
  useEffect(() => {
    setIsInitialized(false);
  }, [workspaceId, channelId]);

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
      // Check if user is member of workspace
      const workspace = mockWorkspaces.find(w => w.id === workspaceId);
      if (workspace && !workspace.isMember(currentUser.id)) {
        // User not a member, redirect to their first workspace
        const userWorkspaces = mockWorkspaces.filter(w => w.isMember(currentUser.id));
        if (userWorkspaces.length > 0) {
          const firstWorkspace = userWorkspaces[0];
          const firstWorkspaceChannels = getChannelsForUser(firstWorkspace.id, currentUser.id);
          if (firstWorkspaceChannels.length > 0) {
            window.location.href = `/workspace/${firstWorkspace.id}/channel/${firstWorkspaceChannels[0].id}`;
          }
        }
        return;
      }

      const userChannels = getChannelsForUser(workspaceId, currentUser.id);
      const userDMs = getDirectMessagesForUser(workspaceId, currentUser.id);
      setChannels(userChannels);
      setDirectMessages(userDMs);
    }
  }, [currentUser, workspaceId, setChannels, setDirectMessages]);

  // Set active channel and load messages
  useEffect(() => {
    if (channels.length > 0) {
      const channel = channels.find(ch => ch.id === channelId);
      
      // If channel not found in this workspace, redirect to first channel
      if (!channel) {
        const firstChannel = channels[0];
        if (firstChannel) {
          window.location.href = `/workspace/${workspaceId}/channel/${firstChannel.id}`;
        }
        return;
      }
      
      if (!activeChannel || activeChannel.id !== channel.id) {
        setActiveChannel(channel);
        loadMessagesForChannel(channelId);
      }
    }
  }, [channelId, channels, activeChannel, workspaceId, setActiveChannel, loadMessagesForChannel]);

  // Mark as initialized when all data is ready
  useEffect(() => {
    // If user has no channels in this workspace, mark as initialized to show empty state
    if (currentUser && activeWorkspace && channels.length === 0) {
      setIsInitialized(true);
      return;
    }

    if (currentUser && activeWorkspace && activeChannel && channels.length > 0) {
      setIsInitialized(true);
    }
  }, [currentUser, activeWorkspace, activeChannel, channels.length]);

  // Handlers
  const handleWorkspaceChange = (newWorkspaceId: string) => {
    console.log('🔄 Workspace change triggered:', { 
      newWorkspaceId, 
      currentUserId: currentUser?.id,
      currentWorkspaceId: activeWorkspace?.id 
    });

    // Skip if already in this workspace
    if (activeWorkspace && activeWorkspace.id === newWorkspaceId) {
      console.log('ℹ️ Already in this workspace, skipping');
      return;
    }

    const workspace = mockWorkspaces.find(w => w.id === newWorkspaceId);
    
    if (!workspace) {
      console.error('❌ Workspace not found:', newWorkspaceId);
      return;
    }

    if (!currentUser) {
      console.error('❌ No current user');
      return;
    }

    // Check if user is member of the workspace
    if (!workspace.isMember(currentUser.id)) {
      console.warn(`⚠️ User ${currentUser.id} is not a member of workspace ${newWorkspaceId}`);
      alert(`You do not have access to workspace: ${workspace.name}`);
      return;
    }

    console.log('✅ User is member of workspace');

    // Get first channel of the new workspace
    const workspaceChannels = getChannelsForUser(newWorkspaceId, currentUser.id);
    console.log('📋 Available channels:', workspaceChannels.map(ch => ({ id: ch.id, name: ch.name })));
    
    const firstChannel = workspaceChannels[0];
    if (firstChannel) {
      console.log('🚀 Redirecting to:', `/workspace/${newWorkspaceId}/channel/${firstChannel.id}`);
      window.location.href = `/workspace/${newWorkspaceId}/channel/${firstChannel.id}`;
    } else {
      console.warn(`⚠️ No channels available for user ${currentUser.id} in workspace ${newWorkspaceId}`);
      alert(`No channels available in workspace: ${workspace.name}`);
    }
  };

  const handleChannelClick = (newChannelId: string) => {
    window.location.href = `/workspace/${workspaceId}/channel/${newChannelId}`;
  };

  const handleDmClick = (userId: string) => {
    window.location.href = `/workspace/${workspaceId}/dm/${userId}`;
  };

  const handleSendMessage = (content: string) => {
    console.log('Send message:', content);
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

  // No channels available - show empty state
  if (channels.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            No channels available
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            You do not have access to any channels in this workspace.
          </p>
        </div>
      </div>
    );
  }

  // Channel not found after redirect check
  if (!activeChannel) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner size="xl" />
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
    const otherUserId = dm.getOtherParticipantId(currentUser.id);
    const otherUser = mockUsers.find(u => u.id === otherUserId);
    return {
      id: otherUserId || dm.id,
      name: otherUser?.name || 'Unknown',
      avatar: otherUser?.avatar,
      status: (otherUser?.status || UserStatus.OFFLINE) as 'online' | 'away' | 'busy' | 'offline',
      statusMessage: otherUser?.statusMessage,
    };
  });

  const messageListMessages = messages.map(msg => {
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
        participants: [], // Would be populated from thread data
      } : undefined,
    };
  });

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
        activeChannelId={activeChannel.id}
        currentUserId={currentUser.id}
        onWorkspaceChange={handleWorkspaceChange}
        onChannelClick={handleChannelClick}
        onDmClick={handleDmClick}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navigation */}
        <TopNavigation
          title={`# ${activeChannel.name}`}
          subtitle={activeChannel.description || activeChannel.topic}
          memberCount={activeChannel.memberIds.length}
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
              placeholder={`Message #${activeChannel.name}`}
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
