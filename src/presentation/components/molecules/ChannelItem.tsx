"use client";

import { clsx } from "clsx";
import { Hash, Lock } from "lucide-react";
import type { Channel } from "@/src/domain/entities/Channel";

export interface ChannelItemProps {
  channel: Channel;
  isActive?: boolean;
  unreadCount?: number;
  onClick?: (channel: Channel) => void;
}

export function ChannelItem({
  channel,
  isActive = false,
  unreadCount = 0,
  onClick,
}: ChannelItemProps) {
  return (
    <button
      onClick={() => onClick?.(channel)}
      className={clsx(
        "w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
        "hover:bg-purple-100",
        isActive
          ? "bg-purple-200 text-purple-900 font-semibold"
          : "text-gray-700"
      )}
    >
      {channel.isPrivate ? (
        <Lock className="w-4 h-4 flex-shrink-0" />
      ) : (
        <Hash className="w-4 h-4 flex-shrink-0" />
      )}
      <span className="flex-1 truncate text-left">{channel.name}</span>
      {unreadCount > 0 && (
        <span className="px-2 py-0.5 text-xs font-semibold bg-red-500 text-white rounded-full">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </button>
  );
}
