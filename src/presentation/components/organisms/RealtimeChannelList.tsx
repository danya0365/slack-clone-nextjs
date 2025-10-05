"use client";

import { useChannels } from "@/src/presentation/hooks/useChannels";
import { useRealtimeChannels } from "@/src/presentation/hooks/useRealtimeChannels";
import { useSlackStore } from "@/src/store/slackStore";

/**
 * RealtimeChannelList - รายการ channels ที่อัพเดทแบบ real-time
 * 
 * Features:
 * - Real-time channel updates (CREATE, UPDATE, DELETE)
 * - Auto-refresh when channels change
 * - Active channel highlighting
 */
export function RealtimeChannelList() {
  const { channels, loading } = useChannels();
  const { currentChannel, setCurrentChannel } = useSlackStore();

  // Enable real-time channel subscriptions
  useRealtimeChannels();

  if (loading) {
    return (
      <div className="p-4">
        <div className="animate-pulse space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-8 bg-gray-200 rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="px-4 py-2 text-sm font-semibold text-gray-600">
        Channels
      </div>
      {channels.map((channel) => (
        <button
          key={channel.id}
          onClick={() => setCurrentChannel(channel)}
          className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
            currentChannel?.id === channel.id
              ? "bg-blue-50 border-l-4 border-blue-500"
              : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-gray-500">#</span>
            <span className="font-medium">{channel.name}</span>
            {channel.isPrivate && (
              <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">
                🔒
              </span>
            )}
          </div>
          {channel.description && (
            <div className="text-xs text-gray-500 mt-1 truncate">
              {channel.description}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
