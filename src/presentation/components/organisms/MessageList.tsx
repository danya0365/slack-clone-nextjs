'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { MessageItem } from '../molecules/MessageItem';
import { DateDivider } from '../molecules/DateDivider';
import { Spinner } from '../atoms/Spinner';

export interface MessageListMessage {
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
  threadInfo?: {
    replyCount: number;
    lastReplyTime: Date | string;
    participants: Array<{
      id: string;
      name: string;
      avatar?: string;
    }>;
  };
}

export interface MessageListProps {
  messages: MessageListMessage[];
  currentUserId: string;
  loading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onReactionToggle?: (messageId: string, emoji: string) => void;
  onThreadClick?: (messageId: string) => void;
  onEditMessage?: (messageId: string) => void;
  onDeleteMessage?: (messageId: string) => void;
  className?: string;
}

/**
 * MessageList component
 * Scrollable list of messages with date dividers
 */
export function MessageList({
  messages,
  currentUserId,
  loading = false,
  hasMore = false,
  onLoadMore,
  onReactionToggle,
  onThreadClick,
  onEditMessage,
  onDeleteMessage,
  className,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  // Group messages by date
  const groupedMessages: Array<{
    date: Date;
    messages: MessageListMessage[];
  }> = [];

  messages.forEach((message) => {
    const messageDate = typeof message.timestamp === 'string' 
      ? new Date(message.timestamp) 
      : message.timestamp;
    const dateKey = messageDate.toDateString();

    let group = groupedMessages.find(
      (g) => g.date.toDateString() === dateKey
    );

    if (!group) {
      group = { date: messageDate, messages: [] };
      groupedMessages.push(group);
    }

    group.messages.push(message);
  });

  if (loading && messages.length === 0) {
    return (
      <div className={cn('flex items-center justify-center h-full', className)}>
        <Spinner size="lg" />
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className={cn('flex flex-col items-center justify-center h-full px-4', className)}>
        <div className="text-6xl mb-4">💬</div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          No messages yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
          Be the first to send a message in this conversation!
        </p>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className={cn('flex-1 overflow-y-auto', className)}
    >
      {/* Load more indicator */}
      {hasMore && (
        <div className="flex justify-center py-4">
          <button
            onClick={onLoadMore}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Load more messages
          </button>
        </div>
      )}

      {/* Messages grouped by date */}
      {groupedMessages.map((group, groupIndex) => (
        <div key={group.date.toISOString()}>
          {/* Date divider */}
          <DateDivider date={group.date} />

          {/* Messages */}
          {group.messages.map((message) => (
            <MessageItem
              key={message.id}
              messageId={message.id}
              content={message.content}
              author={message.author}
              timestamp={message.timestamp}
              isEdited={message.isEdited}
              reactions={message.reactions}
              threadInfo={message.threadInfo}
              currentUserId={currentUserId}
              onReactionToggle={(emoji) =>
                onReactionToggle?.(message.id, emoji)
              }
              onThreadClick={() => onThreadClick?.(message.id)}
              onEdit={() => onEditMessage?.(message.id)}
              onDelete={() => onDeleteMessage?.(message.id)}
            />
          ))}
        </div>
      ))}

      {/* Bottom anchor for auto-scroll */}
      <div ref={bottomRef} />

      {/* Loading indicator */}
      {loading && (
        <div className="flex justify-center py-4">
          <Spinner size="md" />
        </div>
      )}
    </div>
  );
}
