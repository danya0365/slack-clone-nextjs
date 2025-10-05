"use client";

import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";

interface OnlineStatusProps {
  userId: string;
  showText?: boolean;
}

/**
 * OnlineStatus - แสดงสถานะออนไลน์ของผู้ใช้แบบ real-time
 */
export function OnlineStatus({ userId, showText = false }: OnlineStatusProps) {
  const { isUserOnline } = useRealtimePresence();
  const online = isUserOnline(userId);

  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-2.5 h-2.5 rounded-full ${
          online ? "bg-green-500" : "bg-gray-400"
        }`}
        title={online ? "ออนไลน์" : "ออฟไลน์"}
      />
      {showText && (
        <span className="text-xs text-gray-600">
          {online ? "ออนไลน์" : "ออฟไลน์"}
        </span>
      )}
    </div>
  );
}
