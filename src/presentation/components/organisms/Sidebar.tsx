"use client";

import { useState } from "react";
import { ChevronDown, Plus, Hash, Users, Settings, MessageSquarePlus } from "lucide-react";
import { ChannelItem } from "../molecules/ChannelItem";
import { UserItem } from "../molecules/UserItem";
import { Avatar } from "../atoms/Avatar";
import { IconButton } from "../atoms/IconButton";
import type { Channel } from "@/src/domain/entities/Channel";
import type { User } from "@/src/domain/entities/User";
import type { Workspace } from "@/src/domain/entities/Workspace";
import type { Conversation } from "@/src/domain/entities/Conversation";
import { clsx } from "clsx";

export interface SidebarProps {
  workspace: Workspace;
  currentUser: User;
  channels: Channel[];
  conversations: Conversation[];
  users: User[];
  currentChannel?: Channel | null;
  currentConversation?: Conversation | null;
  onChannelClick: (channel: Channel) => void;
  onUserClick: (user: User) => void;
  onConversationClick: (conversation: Conversation) => void;
  onCreateChannelClick: () => void;
  onStartDMClick: () => void;
  onWorkspaceSettingsClick?: () => void;
}

export function Sidebar({
  workspace,
  currentUser,
  channels,
  conversations,
  users,
  currentChannel,
  currentConversation,
  onChannelClick,
  onUserClick,
  onConversationClick,
  onCreateChannelClick,
  onStartDMClick,
  onWorkspaceSettingsClick,
}: SidebarProps) {
  const [channelsExpanded, setChannelsExpanded] = useState(true);
  const [dmsExpanded, setDmsExpanded] = useState(true);

  // Get user info for each conversation
  const getConversationUser = (conversation: Conversation): User | undefined => {
    const otherUserId = conversation.participants.find((id: string) => id !== currentUser.id);
    return users.find((u) => u.id === otherUserId);
  };

  return (
    <div className="w-64 bg-purple-900 text-white flex flex-col h-full">
      {/* Workspace Header */}
      <div className="p-4 border-b border-purple-800">
        <button
          onClick={onWorkspaceSettingsClick}
          className="w-full flex items-center justify-between hover:bg-purple-800 rounded px-2 py-1 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Avatar src={workspace.iconUrl} alt={workspace.name} size="sm" />
            <span className="font-semibold">{workspace.name}</span>
          </div>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        {/* Channels Section */}
        <div className="px-2 py-3">
          <button
            onClick={() => setChannelsExpanded(!channelsExpanded)}
            className="w-full flex items-center justify-between px-2 py-1 hover:bg-purple-800 rounded text-sm font-semibold"
          >
            <div className="flex items-center gap-2">
              <ChevronDown
                className={clsx(
                  "w-4 h-4 transition-transform",
                  !channelsExpanded && "-rotate-90"
                )}
              />
              <Hash className="w-4 h-4" />
              <span>ช่อง</span>
            </div>
            <IconButton
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onCreateChannelClick();
              }}
            >
              <Plus className="w-4 h-4" />
            </IconButton>
          </button>
          {channelsExpanded && (
            <div className="mt-1 space-y-0.5">
              {channels.map((channel) => (
                <ChannelItem
                  key={channel.id}
                  channel={channel}
                  isActive={currentChannel?.id === channel.id}
                  onClick={onChannelClick}
                />
              ))}
            </div>
          )}
        </div>

        {/* Direct Messages Section */}
        <div className="px-2 py-3">
          <button
            onClick={() => setDmsExpanded(!dmsExpanded)}
            className="w-full flex items-center justify-between px-2 py-1 hover:bg-purple-800 rounded text-sm font-semibold"
          >
            <div className="flex items-center gap-2">
              <ChevronDown
                className={clsx(
                  "w-4 h-4 transition-transform",
                  !dmsExpanded && "-rotate-90"
                )}
              />
              <Users className="w-4 h-4" />
              <span>ข้อความส่วนตัว</span>
            </div>
            <IconButton
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onStartDMClick();
              }}
            >
              <MessageSquarePlus className="w-4 h-4" />
            </IconButton>
          </button>
          {dmsExpanded && (
            <div className="mt-1 space-y-0.5">
              {conversations.map((conversation) => {
                const user = getConversationUser(conversation);
                if (!user) return null;
                return (
                  <UserItem
                    key={conversation.id}
                    user={user}
                    isActive={currentConversation?.id === conversation.id}
                    onClick={() => {
                      onConversationClick(conversation);
                      onUserClick(user);
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Current User Footer */}
      <div className="p-4 border-t border-purple-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar
              src={currentUser.avatarUrl}
              alt={currentUser.displayName}
              size="sm"
              status={currentUser.status}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {currentUser.displayName}
              </p>
              <p className="text-xs text-purple-300 truncate">
                {currentUser.status}
              </p>
            </div>
          </div>
          <IconButton size="sm" onClick={onWorkspaceSettingsClick}>
            <Settings className="w-4 h-4" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
