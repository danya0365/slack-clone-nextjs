import React from 'react';
import { cn } from '@/lib/utils';
import { Avatar } from '../atoms/Avatar';

export interface ThreadPreviewProps {
  replyCount: number;
  lastReplyTime: Date | string;
  participants: Array<{
    id: string;
    name: string;
    avatar?: string;
  }>;
  onClick?: () => void;
  className?: string;
}

/**
 * ThreadPreview component
 * Shows thread reply count and participants
 */
export function ThreadPreview({
  replyCount,
  lastReplyTime,
  participants,
  onClick,
  className,
}: ThreadPreviewProps) {
  const formatTime = (time: Date | string) => {
    const date = typeof time === 'string' ? new Date(time) : time;
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  const displayParticipants = participants.slice(0, 3);
  const remainingCount = participants.length - 3;

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 px-3 py-2 text-left transition-colors',
        'hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded',
        className
      )}
    >
      {/* Participant avatars */}
      <div className="flex -space-x-2">
        {displayParticipants.map((participant) => (
          <Avatar
            key={participant.id}
            src={participant.avatar}
            name={participant.name}
            size="xs"
            className="ring-2 ring-white dark:ring-gray-800"
          />
        ))}
        {remainingCount > 0 && (
          <div className="w-6 h-6 rounded-md bg-gray-200 dark:bg-gray-700 flex items-center justify-center ring-2 ring-white dark:ring-gray-800">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              +{remainingCount}
            </span>
          </div>
        )}
      </div>

      {/* Thread info */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Last reply {formatTime(lastReplyTime)}
        </p>
      </div>

      {/* Arrow icon */}
      <svg
        className="w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );
}
