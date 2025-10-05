'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Tooltip } from '../atoms/Tooltip';

export interface ReactionButtonProps {
  emoji: string;
  count: number;
  userIds: string[];
  currentUserId: string;
  onToggle?: () => void;
  className?: string;
}

/**
 * ReactionButton component
 * Shows emoji reaction with count and allows toggling
 */
export function ReactionButton({
  emoji,
  count,
  userIds,
  currentUserId,
  onToggle,
  className,
}: ReactionButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const hasReacted = userIds.includes(currentUserId);

  const getTooltipText = () => {
    if (count === 1) {
      return hasReacted ? 'You reacted' : '1 person reacted';
    }
    if (count === 2 && hasReacted) {
      return 'You and 1 other';
    }
    if (hasReacted) {
      return `You and ${count - 1} others`;
    }
    return `${count} people reacted`;
  };

  return (
    <Tooltip content={getTooltipText()} position="top">
      <button
        onClick={onToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md transition-colors',
          'border',
          hasReacted
            ? 'bg-blue-50 border-blue-300 dark:bg-blue-900/20 dark:border-blue-700'
            : 'bg-white border-gray-200 hover:border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:hover:border-gray-600',
          className
        )}
      >
        <span className="text-base leading-none">{emoji}</span>
        <span
          className={cn(
            'font-medium',
            hasReacted
              ? 'text-blue-700 dark:text-blue-300'
              : 'text-gray-700 dark:text-gray-300'
          )}
        >
          {count}
        </span>
      </button>
    </Tooltip>
  );
}
