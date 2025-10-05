import React from 'react';
import { cn } from '@/lib/utils';
import { Avatar } from '../atoms/Avatar';
import { StatusIndicator } from '../atoms/StatusIndicator';

export interface UserMenuItemProps {
  userId: string;
  name: string;
  avatar?: string;
  status?: 'online' | 'away' | 'busy' | 'offline';
  statusMessage?: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

/**
 * UserMenuItem component
 * Displays user with avatar and status in sidebar/lists
 */
export function UserMenuItem({
  userId,
  name,
  avatar,
  status = 'offline',
  statusMessage,
  isActive = false,
  onClick,
  className,
}: UserMenuItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-4 py-2 text-left transition-colors',
        'hover:bg-gray-100 dark:hover:bg-gray-700',
        isActive && 'bg-blue-50 dark:bg-blue-900/20',
        className
      )}
    >
      <Avatar
        src={avatar}
        name={name}
        size="sm"
        status={status}
        showStatus={true}
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
            {name}
          </span>
        </div>
        {statusMessage && (
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {statusMessage}
          </p>
        )}
      </div>
    </button>
  );
}
