'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Avatar } from '../atoms/Avatar';

export interface Workspace {
  id: string;
  name: string;
  icon?: string;
}

export interface WorkspaceSelectorProps {
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  onWorkspaceChange: (workspaceId: string) => void;
  className?: string;
}

/**
 * WorkspaceSelector component
 * Dropdown to switch between workspaces
 */
export function WorkspaceSelector({
  workspaces,
  activeWorkspace,
  onWorkspaceChange,
  className,
}: WorkspaceSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn('relative', className)}>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between gap-2 px-4 py-3',
          'bg-[#3f0e40] hover:bg-[#350d36] text-white transition-colors',
          'border-b border-[#2c0b2e]'
        )}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="text-2xl">{activeWorkspace.icon || '🏢'}</div>
          <div className="flex-1 min-w-0 text-left">
            <p className="font-bold text-sm truncate">{activeWorkspace.name}</p>
          </div>
        </div>
        
        <svg
          className={cn(
            'w-4 h-4 transition-transform',
            isOpen && 'rotate-180'
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <div className="absolute top-full left-0 right-0 z-20 mt-1 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 max-h-80 overflow-y-auto">
            {workspaces.map((workspace) => (
              <button
                key={workspace.id}
                onClick={() => {
                  onWorkspaceChange(workspace.id);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 text-left transition-colors',
                  'hover:bg-gray-50 dark:hover:bg-gray-700',
                  workspace.id === activeWorkspace.id &&
                    'bg-blue-50 dark:bg-blue-900/20'
                )}
              >
                <div className="text-2xl">{workspace.icon || '🏢'}</div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      'text-sm truncate',
                      workspace.id === activeWorkspace.id
                        ? 'font-bold text-blue-700 dark:text-blue-300'
                        : 'font-medium text-gray-900 dark:text-gray-100'
                    )}
                  >
                    {workspace.name}
                  </p>
                </div>
                {workspace.id === activeWorkspace.id && (
                  <svg
                    className="w-5 h-5 text-blue-700 dark:text-blue-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
