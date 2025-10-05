"use client";

import { Avatar } from "../atoms/Avatar";
import { OnlineStatus } from "./OnlineStatus";
import type { User } from "@/src/domain/entities/User";

interface UserListItemProps {
  user: User;
  onClick?: () => void;
  showStatus?: boolean;
}

/**
 * UserListItem - แสดง user ในรายการ
 */
export function UserListItem({ 
  user, 
  onClick,
  showStatus = true 
}: UserListItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors text-left"
    >
      <Avatar
        src={user.avatarUrl}
        alt={user.displayName}
        size="md"
        status={showStatus ? user.status : undefined}
      />
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 dark:text-white truncate">
          {user.displayName}
        </p>
        <div className="flex items-center gap-2">
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {user.email}
          </p>
          {showStatus && (
            <OnlineStatus userId={user.id} />
          )}
        </div>
      </div>
    </button>
  );
}
