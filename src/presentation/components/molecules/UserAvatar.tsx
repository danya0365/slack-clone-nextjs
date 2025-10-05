"use client";

import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";

interface UserAvatarProps {
  userId: string;
  userName?: string;
  avatarUrl?: string;
  size?: "sm" | "md" | "lg";
  showOnlineStatus?: boolean;
}

const SIZE_CLASSES = {
  sm: "w-8 h-8 text-sm",
  md: "w-10 h-10 text-base",
  lg: "w-12 h-12 text-lg",
};

const STATUS_SIZE_CLASSES = {
  sm: "w-2.5 h-2.5",
  md: "w-3 h-3",
  lg: "w-3.5 h-3.5",
};

/**
 * UserAvatar - Avatar component with real-time online status
 */
export function UserAvatar({
  userId,
  userName = "User",
  avatarUrl,
  size = "md",
  showOnlineStatus = true,
}: UserAvatarProps) {
  const { isUserOnline } = useRealtimePresence();
  const online = isUserOnline(userId);

  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    "bg-red-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-indigo-500",
  ];
  
  // Simple hash function to get consistent color for user
  const colorIndex = userId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <div className="relative inline-block">
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={userName}
          className={`${SIZE_CLASSES[size]} rounded-full object-cover`}
        />
      ) : (
        <div
          className={`${SIZE_CLASSES[size]} ${bgColor} rounded-full flex items-center justify-center text-white font-semibold`}
        >
          {initials}
        </div>
      )}

      {/* Online status indicator */}
      {showOnlineStatus && (
        <div
          className={`absolute bottom-0 right-0 ${STATUS_SIZE_CLASSES[size]} rounded-full border-2 border-white ${
            online ? "bg-green-500" : "bg-gray-400"
          }`}
          title={online ? "ออนไลน์" : "ออฟไลน์"}
        />
      )}
    </div>
  );
}
