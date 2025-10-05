"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "../organisms/Sidebar";
import { ChatArea } from "../organisms/ChatArea";
import { CreateChannelModal } from "../organisms/CreateChannelModal";
import { UserListModal } from "../organisms/UserListModal";
import { useSlackStore } from "@/src/store/slackStore";
import { useChannels } from "@/src/presentation/hooks/useChannels";
import { useMessages } from "@/src/presentation/hooks/useMessages";
import { useConversations } from "@/src/presentation/hooks/useConversations";
import type { Channel } from "@/src/domain/entities/Channel";
import type { User } from "@/src/domain/entities/User";
import type { Conversation } from "@/src/domain/entities/Conversation";

export function WorkspaceLayout() {
  const {
    currentUser,
    currentWorkspace,
    channels,
    conversations,
    currentChannel,
    currentConversation,
    messages,
    setCurrentChannel,
    setCurrentConversation,
  } = useSlackStore();

  const [isCreateChannelModalOpen, setIsCreateChannelModalOpen] = useState(false);
  const [isUserListModalOpen, setIsUserListModalOpen] = useState(false);
  
  // Use hooks for database operations
  const { createChannel } = useChannels();
  const { sendMessage } = useMessages();
  const { getOrCreateDirectConversation } = useConversations();

  const [usersMap, setUsersMap] = useState<Map<string, User>>(new Map());

  // Mock users for demo
  useEffect(() => {
    if (currentUser) {
      const mockUsers = new Map<string, User>();
      mockUsers.set(currentUser.id, currentUser);
      setUsersMap(mockUsers);
    }
  }, [currentUser]);

  const handleChannelClick = (channel: Channel) => {
    setCurrentChannel(channel);
    // TODO: Load messages for channel
  };

  const handleUserClick = async (user: User) => {
    if (!currentUser || !currentWorkspace) return;
    
    try {
      const conversation = await getOrCreateDirectConversation(user.id);
      setCurrentConversation(conversation);
      setCurrentChannel(null);
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  };

  const handleConversationClick = (conversation: Conversation) => {
    setCurrentConversation(conversation);
    setCurrentChannel(null);
  };

  const handleSendMessage = async (content: string, files?: File[]) => {
    if (!currentUser) return;
    
    try {
      await sendMessage(content, files);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const handleCreateChannel = async (data: {
    name: string;
    description?: string;
    isPrivate: boolean;
  }) => {
    try {
      const channel = await createChannel(data);
      setCurrentChannel(channel);
      setIsCreateChannelModalOpen(false);
    } catch (error) {
      console.error("Failed to create channel:", error);
      alert(error instanceof Error ? error.message : "Failed to create channel");
    }
  };

  if (!currentUser || !currentWorkspace) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>กำลังโหลด...</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          workspace={currentWorkspace}
          currentUser={currentUser}
          channels={channels}
          conversations={conversations}
          users={Array.from(usersMap.values())}
          currentChannel={currentChannel}
          currentConversation={currentConversation}
          onChannelClick={handleChannelClick}
          onUserClick={handleUserClick}
          onConversationClick={handleConversationClick}
          onCreateChannelClick={() => setIsCreateChannelModalOpen(true)}
          onStartDMClick={() => setIsUserListModalOpen(true)}
        />
        <ChatArea
          channel={currentChannel}
          conversation={
            currentConversation
              ? {
                  user:
                    usersMap.get(
                      currentConversation.participants.find(
                        (id) => id !== currentUser.id
                      ) || ""
                    ) || currentUser,
                }
              : null
          }
          messages={messages}
          users={usersMap}
          currentUserId={currentUser.id}
          onSendMessage={handleSendMessage}
        />
      </div>

      <CreateChannelModal
        isOpen={isCreateChannelModalOpen}
        onClose={() => setIsCreateChannelModalOpen(false)}
        onSubmit={handleCreateChannel}
      />
      <UserListModal
        isOpen={isUserListModalOpen}
        onClose={() => setIsUserListModalOpen(false)}
        onSelectUser={handleUserClick}
      />
    </>
  );
}
