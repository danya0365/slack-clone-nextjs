"use client";

import { SearchResultItem as SearchResult } from "@/src/domain/entities/Search";
import type { Message } from "@/src/domain/entities/Message";
import type { Channel } from "@/src/domain/entities/Channel";
import type { User } from "@/src/domain/entities/User";
import { Hash, User as UserIcon, MessageSquare } from "lucide-react";
import { format } from "date-fns";

interface SearchResultItemProps {
  result: SearchResult;
  onClick?: () => void;
}

/**
 * SearchResultItem - แสดงผลลัพธ์การค้นหาแต่ละรายการ
 */
export function SearchResultItem({ result, onClick }: SearchResultItemProps) {
  const { type, data, highlights } = result;

  return (
    <button
      onClick={onClick}
      className="w-full p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left border-b border-gray-100 dark:border-gray-700 last:border-0"
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0 mt-1">
          {type === "messages" && (
            <MessageSquare className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          )}
          {type === "channels" && (
            <Hash className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          )}
          {type === "users" && (
            <UserIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {type === "messages" && <MessageResultContent data={data as Message} highlights={highlights} />}
          {type === "channels" && <ChannelResultContent data={data as Channel} highlights={highlights} />}
          {type === "users" && <UserResultContent data={data as User} highlights={highlights} />}
        </div>
      </div>
    </button>
  );
}

/**
 * Message result content
 */
function MessageResultContent({ data, highlights }: { data: Message; highlights?: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs text-gray-500 dark:text-gray-400">ข้อความ</span>
        <span className="text-xs text-gray-400 dark:text-gray-500">•</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {format(data.createdAt, "dd MMM yyyy HH:mm")}
        </span>
      </div>
      <p className="text-sm text-gray-900 dark:text-gray-200 line-clamp-2">{data.content}</p>
      {highlights && highlights.length > 0 && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">{highlights[0]}</p>
      )}
    </div>
  );
}

/**
 * Channel result content
 */
function ChannelResultContent({ data, highlights }: { data: Channel; highlights?: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <span className="font-semibold text-sm text-gray-900 dark:text-white"># {data.name}</span>
        {data.isPrivate && (
          <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded">
            Private
          </span>
        )}
      </div>
      {data.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">{data.description}</p>
      )}
      {highlights && highlights.length > 0 && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">{highlights[0]}</p>
      )}
    </div>
  );
}

/**
 * User result content
 */
function UserResultContent({ data, highlights }: { data: User; highlights?: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        {data.avatarUrl ? (
          <img
            src={data.avatarUrl}
            alt={data.displayName}
            className="w-8 h-8 rounded-full"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-700 flex items-center justify-center text-white text-sm font-semibold">
            {data.displayName.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-gray-900 dark:text-white">{data.displayName}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{data.email}</p>
        </div>
      </div>
      {highlights && highlights.length > 0 && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">{highlights[0]}</p>
      )}
    </div>
  );
}
