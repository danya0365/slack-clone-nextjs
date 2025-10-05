'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { WorkspaceSelector } from '../molecules/WorkspaceSelector';
import { ChannelItem } from '../molecules/ChannelItem';
import { UserMenuItem } from '../molecules/UserMenuItem';
import { Button } from '../atoms/Button';
import { Divider } from '../atoms/Divider';

export interface SidebarChannel {
  id: string;
  name: string;
  isPrivate?: boolean;
  unreadCount?: number;
  hasUnreadMentions?: boolean;
}

export interface SidebarUser {
  id: string;
  name: string;
  avatar?: string;
  status?: 'online' | 'away' | 'busy' | 'offline';
  statusMessage?: string;
}

export interface SidebarProps {
  workspaces: Array<{
    id: string;
    name: string;
    icon?: string;
  }>;
  activeWorkspace: {
    id: string;
    name: string;
    icon?: string;
  };
  channels: SidebarChannel[];
  directMessages: SidebarUser[];
  activeChannelId?: string;
  activeDmUserId?: string;
  currentUserId: string;
  onWorkspaceChange: (workspaceId: string) => void;
  onChannelClick: (channelId: string) => void;
  onDmClick: (userId: string) => void;
  onNewChannel?: () => void;
  onNewDm?: () => void;
  className?: string;
}

/**
 * Sidebar component
 * Main navigation sidebar with workspaces, channels, and DMs
 */
export function Sidebar({
  workspaces,
  activeWorkspace,
  channels,
  directMessages,
  activeChannelId,
  activeDmUserId,
  currentUserId,
  onWorkspaceChange,
  onChannelClick,
  onDmClick,
  onNewChannel,
  onNewDm,
  className,
}: SidebarProps) {
  const publicChannels = channels.filter((ch) => !ch.isPrivate);
  const privateChannels = channels.filter((ch) => ch.isPrivate);

  return (
    <aside
      className={cn(
        'w-[260px] h-screen bg-[#3f0e40] text-white flex flex-col',
        className
      )}
    >
      {/* Workspace selector */}
      <WorkspaceSelector
        workspaces={workspaces}
        activeWorkspace={activeWorkspace}
        onWorkspaceChange={onWorkspaceChange}
      />

      {/* Navigation content */}
      <div className="flex-1 overflow-y-auto">
        {/* Channels section */}
        <div className="py-4">
          <div className="flex items-center justify-between px-4 mb-2">
            <button className="flex items-center gap-1 text-sm font-medium hover:text-white/80 transition-colors">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              Channels
            </button>
            <button
              onClick={onNewChannel}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Add channel"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {publicChannels.map((channel) => (
            <ChannelItem
              key={channel.id}
              channelId={channel.id}
              name={channel.name}
              isPrivate={channel.isPrivate}
              unreadCount={channel.unreadCount}
              hasUnreadMentions={channel.hasUnreadMentions}
              isActive={channel.id === activeChannelId}
              onClick={() => onChannelClick(channel.id)}
              className="text-white/70 hover:text-white hover:bg-white/10"
            />
          ))}

          {privateChannels.length > 0 && (
            <>
              <div className="mt-4 px-4 mb-2">
                <span className="text-xs font-medium text-white/60">Private channels</span>
              </div>
              {privateChannels.map((channel) => (
                <ChannelItem
                  key={channel.id}
                  channelId={channel.id}
                  name={channel.name}
                  isPrivate={channel.isPrivate}
                  unreadCount={channel.unreadCount}
                  hasUnreadMentions={channel.hasUnreadMentions}
                  isActive={channel.id === activeChannelId}
                  onClick={() => onChannelClick(channel.id)}
                  className="text-white/70 hover:text-white hover:bg-white/10"
                />
              ))}
            </>
          )}
        </div>

        {/* Direct Messages section */}
        <div className="py-4">
          <div className="flex items-center justify-between px-4 mb-2">
            <button className="flex items-center gap-1 text-sm font-medium hover:text-white/80 transition-colors">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              Direct messages
            </button>
            <button
              onClick={onNewDm}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="New DM"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          {directMessages.map((user) => (
            <UserMenuItem
              key={user.id}
              userId={user.id}
              name={user.name}
              avatar={user.avatar}
              status={user.status}
              statusMessage={user.statusMessage}
              isActive={user.id === activeDmUserId}
              onClick={() => onDmClick(user.id)}
              className="text-white/70 hover:text-white hover:bg-white/10"
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          className="!text-white !border-white/20 hover:!bg-white/10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add channels
        </Button>
      </div>
    </aside>
  );
}
