'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { SearchBar } from '../molecules/SearchBar';
import { Avatar } from '../atoms/Avatar';

export interface TopNavigationProps {
  title: string;
  subtitle?: string;
  memberCount?: number;
  currentUser: {
    id: string;
    name: string;
    avatar?: string;
    status?: 'online' | 'away' | 'busy' | 'offline';
  };
  onSearch?: (query: string) => void;
  onInfoClick?: () => void;
  onMembersClick?: () => void;
  onProfileClick?: () => void;
  className?: string;
}

/**
 * TopNavigation component
 * Top navigation bar with search and user menu
 */
export function TopNavigation({
  title,
  subtitle,
  memberCount,
  currentUser,
  onSearch,
  onInfoClick,
  onMembersClick,
  onProfileClick,
  className,
}: TopNavigationProps) {
  return (
    <nav
      className={cn(
        'h-[46px] flex items-center justify-between gap-4 px-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800',
        className
      )}
    >
      {/* Left: Channel/DM info */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <button
          onClick={onInfoClick}
          className="flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 px-2 py-1 rounded transition-colors min-w-0"
        >
          <h1 className="font-bold text-lg text-gray-900 dark:text-gray-100 truncate">
            {title}
          </h1>
          <svg className="w-4 h-4 flex-shrink-0 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {subtitle && (
          <span className="text-sm text-gray-500 dark:text-gray-400 truncate hidden md:block">
            {subtitle}
          </span>
        )}
      </div>

      {/* Center: Search bar */}
      <div className="flex-1 max-w-2xl hidden lg:block">
        <SearchBar onSearch={onSearch} />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Members button */}
        {memberCount && (
          <button
            onClick={onMembersClick}
            className="flex items-center gap-1 px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800 rounded transition-colors"
            title="View members"
          >
            <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 hidden sm:inline">
              {memberCount}
            </span>
          </button>
        )}

        {/* Search button (mobile) */}
        <button
          className="lg:hidden p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded transition-colors"
          title="Search"
        >
          <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>

        {/* User profile */}
        <button
          onClick={onProfileClick}
          className="hover:opacity-80 transition-opacity"
          title="Profile & settings"
        >
          <Avatar
            src={currentUser.avatar}
            name={currentUser.name}
            size="sm"
            status={currentUser.status}
            showStatus
          />
        </button>
      </div>
    </nav>
  );
}
