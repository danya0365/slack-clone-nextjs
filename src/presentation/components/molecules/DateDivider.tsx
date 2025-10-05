import React from 'react';
import { cn } from '@/lib/utils';

export interface DateDividerProps {
  date: Date | string;
  className?: string;
}

/**
 * DateDivider component
 * Displays date separator in message list
 */
export function DateDivider({ date, className }: DateDividerProps) {
  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Check if today
    if (dateObj.toDateString() === today.toDateString()) {
      return 'Today';
    }

    // Check if yesterday
    if (dateObj.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }

    // Format as date
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(dateObj);
  };

  return (
    <div className={cn('relative flex items-center my-4', className)}>
      <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
      <div className="px-4">
        <span className="inline-block px-3 py-1 text-xs font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full">
          {formatDate(date)}
        </span>
      </div>
      <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
    </div>
  );
}
