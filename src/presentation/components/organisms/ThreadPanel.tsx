'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { MessageItem } from '../molecules/MessageItem';
import { MessageComposer } from '../molecules/MessageComposer';
import { Button } from '../atoms/Button';
import { Divider } from '../atoms/Divider';

export interface ThreadPanelMessage {
  id: string;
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
}

export interface ThreadPanelProps {
  parentMessage: ThreadPanelMessage;
  replies: ThreadPanelMessage[];
  currentUserId: string;
  isOpen: boolean;
  onClose: () => void;
  onSendReply: (content: string) => void;
  onReactionToggle?: (messageId: string, emoji: string) => void;
  className?: string;
}

/**
 * ThreadPanel component
 * Side panel showing thread conversation
 */
export function ThreadPanel({
  parentMessage,
  replies,
  currentUserId,
  isOpen,
  onClose,
  onSendReply,
  onReactionToggle,
  className,
}: ThreadPanelProps) {
  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'w-[400px] h-screen bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 flex flex-col',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800">
        <h2 className="font-bold text-lg text-gray-900 dark:text-gray-100">
          Thread
        </h2>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors"
          title="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Thread content */}
      <div className="flex-1 overflow-y-auto">
        {/* Parent message */}
        <div className="bg-gray-50 dark:bg-gray-800/50">
          <MessageItem
            messageId={parentMessage.id}
            content={parentMessage.content}
            author={parentMessage.author}
            timestamp={parentMessage.timestamp}
            isEdited={parentMessage.isEdited}
            reactions={parentMessage.reactions}
            currentUserId={currentUserId}
            onReactionToggle={(emoji) =>
              onReactionToggle?.(parentMessage.id, emoji)
            }
          />
        </div>

        <Divider className="my-4">
          <span className="text-gray-500 dark:text-gray-400">
            {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
          </span>
        </Divider>

        {/* Replies */}
        {replies.map((reply) => (
          <MessageItem
            key={reply.id}
            messageId={reply.id}
            content={reply.content}
            author={reply.author}
            timestamp={reply.timestamp}
            isEdited={reply.isEdited}
            reactions={reply.reactions}
            currentUserId={currentUserId}
            onReactionToggle={(emoji) =>
              onReactionToggle?.(reply.id, emoji)
            }
          />
        ))}

        {/* Empty state */}
        {replies.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="text-4xl mb-3">💬</div>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              No replies yet. Start the conversation!
            </p>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <MessageComposer
          placeholder="Reply to thread..."
          onSend={onSendReply}
        />
      </div>
    </div>
  );
}
