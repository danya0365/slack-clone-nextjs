"use client";

import { clsx } from "clsx";
import { Avatar } from "../atoms/Avatar";
import type { User } from "@/src/domain/entities/User";

export interface UserItemProps {
  user: User;
  isActive?: boolean;
  unreadCount?: number;
  onClick?: (user: User) => void;
}

export function UserItem({
  user,
  isActive = false,
  unreadCount = 0,
  onClick,
}: UserItemProps) {
  return (
    <button
      onClick={() => onClick?.(user)}
      className={clsx(
        "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
        "hover:bg-purple-100",
        isActive
          ? "bg-purple-200 text-purple-900"
          : "text-gray-700"
      )}
    >
      <Avatar
        src={user.avatarUrl}
        alt={user.displayName}
        size="sm"
        status={user.status}
      />
      <span className="flex-1 truncate text-left text-sm font-medium">
        {user.displayName}
      </span>
      {unreadCount > 0 && (
        <span className="px-2 py-0.5 text-xs font-semibold bg-red-500 text-white rounded-full">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </button>
  );
}
