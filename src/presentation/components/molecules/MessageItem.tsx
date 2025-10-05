'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Avatar } from '../atoms/Avatar';
import { ReactionButton } from './ReactionButton';
import { ThreadPreview } from './ThreadPreview';

export interface MessageItemProps {
  messageId: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  timestamp: Date | string;
  isEdited?: boolean;
  reactions?: Array<{
    emoji: string;
    count: number;
    userIds: string[];
  }>;
  threadInfo?: {
    replyCount: number;
    lastReplyTime: Date | string;
    participants: Array<{
      id: string;
      name: string;
      avatar?: string;
    }>;
  };
  currentUserId: string;
  onReactionToggle?: (emoji: string) => void;
  onThreadClick?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
}

/**
 * MessageItem component
 * Displays a single message with reactions and thread info
 */
export function MessageItem({
  messageId,
  content,
  author,
  timestamp,
  isEdited = false,
  reactions = [],
  threadInfo,
  currentUserId,
  onReactionToggle,
  onThreadClick,
  onEdit,
  onDelete,
  className,
}: MessageItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isOwnMessage = author.id === currentUserId;

  const formatTime = (time: Date | string) => {
    const date = typeof time === 'string' ? new Date(time) : time;
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
        className
      )}
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <Avatar
          src={author.avatar}
          name={author.name}
          size="md"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-bold text-sm text-gray-900 dark:text-gray-100">
              {author.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatTime(timestamp)}
            </span>
            {isEdited && (
              <span className="text-xs text-gray-400">(edited)</span>
            )}
          </div>

          {/* Message content */}
          <div className="text-sm text-gray-900 dark:text-gray-100 whitespace-pre-wrap break-words">
            {content}
          </div>

          {/* Reactions */}
          {reactions.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {reactions.map((reaction, index) => (
                <ReactionButton
                  key={`${reaction.emoji}-${index}`}
                  emoji={reaction.emoji}
                  count={reaction.count}
                  userIds={reaction.userIds}
                  currentUserId={currentUserId}
                  onToggle={() => onReactionToggle?.(reaction.emoji)}
                />
              ))}
            </div>
          )}

          {/* Thread preview */}
          {threadInfo && threadInfo.replyCount > 0 && (
            <div className="mt-2">
              <ThreadPreview
                replyCount={threadInfo.replyCount}
                lastReplyTime={threadInfo.lastReplyTime}
                participants={threadInfo.participants}
                onClick={onThreadClick}
              />
            </div>
          )}
        </div>

        {/* Action buttons (shown on hover) */}
        {isHovered && (
          <div className="flex items-start gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
              title="Add reaction"
            >
              <span className="text-base">😊</span>
            </button>
            <button
              onClick={onThreadClick}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
              title="Reply in thread"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </button>
            {isOwnMessage && (
              <>
                <button
                  onClick={onEdit}
                  className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                  title="Edit"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={onDelete}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-600"
                  title="Delete"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
