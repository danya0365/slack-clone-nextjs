import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '../atoms/Badge';

export interface ChannelItemProps {
  channelId: string;
  name: string;
  isPrivate?: boolean;
  unreadCount?: number;
  isMuted?: boolean;
  isActive?: boolean;
  hasUnreadMentions?: boolean;
  onClick?: () => void;
  className?: string;
}

/**
 * ChannelItem component
 * Displays channel in sidebar channel list
 */
export function ChannelItem({
  channelId,
  name,
  isPrivate = false,
  unreadCount = 0,
  isMuted = false,
  isActive = false,
  hasUnreadMentions = false,
  onClick,
  className,
}: ChannelItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-2 px-4 py-1.5 text-left transition-colors group',
        'hover:bg-gray-100 dark:hover:bg-gray-700',
        isActive && 'bg-blue-50 dark:bg-blue-900/20',
        isMuted && 'opacity-60',
        className
      )}
    >
      {/* Channel icon */}
      <span className="text-gray-500 dark:text-gray-400 text-sm">
        {isPrivate ? '🔒' : '#'}
      </span>
      
      {/* Channel name */}
      <span
        className={cn(
          'flex-1 text-sm truncate',
          isActive
            ? 'font-bold text-gray-900 dark:text-gray-100'
            : 'font-normal text-gray-700 dark:text-gray-300',
          unreadCount > 0 && !isActive && 'font-bold'
        )}
      >
        {name}
      </span>
      
      {/* Unread badge */}
      {unreadCount > 0 && (
        <Badge
          variant={hasUnreadMentions ? 'danger' : 'default'}
          size="sm"
        >
          {unreadCount > 99 ? '99+' : unreadCount}
        </Badge>
      )}
      
      {/* Muted indicator */}
      {isMuted && !unreadCount && (
        <span className="text-xs text-gray-400">🔕</span>
      )}
    </button>
  );
}
