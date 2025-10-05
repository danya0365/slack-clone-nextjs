import React from 'react';
import { cn } from '@/lib/utils';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  children?: React.ReactNode;
}

/**
 * Divider component
 * Visual separator with optional label
 */
export function Divider({
  orientation = 'horizontal',
  className,
  children,
}: DividerProps) {
  if (children) {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {children}
        </span>
        <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        orientation === 'horizontal'
          ? 'w-full border-t border-gray-200 dark:border-gray-700'
          : 'h-full border-l border-gray-200 dark:border-gray-700',
        className
      )}
      role="separator"
      aria-orientation={orientation}
    />
  );
}
