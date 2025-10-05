"use client";

import { useState } from "react";
import { useMessages } from "@/src/presentation/hooks/useMessages";
import { useSlackStore } from "@/src/store/slackStore";

interface MessageReactionsProps {
  messageId: string;
  reactions?: Array<{
    emoji: string;
    count: number;
    userIds: string[];
  }>;
}

const EMOJI_OPTIONS = ["👍", "❤️", "😊", "🎉", "🔥", "👏", "✅"];

/**
 * MessageReactions - Real-time reaction component
 * 
 * Features:
 * - Add/remove reactions
 * - Show reaction counts
 * - Highlight user's own reactions
 * - Emoji picker
 */
export function MessageReactions({ 
  messageId, 
  reactions = [] 
}: MessageReactionsProps) {
  const [showPicker, setShowPicker] = useState(false);
  const { currentUser } = useSlackStore();
  const { addReaction, removeReaction } = useMessages();

  const handleReactionClick = async (emoji: string) => {
    if (!currentUser) return;

    const reaction = reactions.find((r) => r.emoji === emoji);
    const hasReacted = reaction?.userIds.includes(currentUser.id);

    try {
      if (hasReacted) {
        await removeReaction(messageId, emoji);
      } else {
        await addReaction(messageId, emoji);
      }
      setShowPicker(false);
    } catch (error) {
      console.error("Failed to handle reaction:", error);
    }
  };

  return (
    <div className="relative flex items-center gap-1 flex-wrap mt-1">
      {/* Existing reactions */}
      {reactions.map((reaction) => {
        const hasReacted = currentUser && reaction.userIds.includes(currentUser.id);
        
        return (
          <button
            key={reaction.emoji}
            onClick={() => handleReactionClick(reaction.emoji)}
            className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 transition-colors ${
              hasReacted
                ? "bg-blue-100 border border-blue-300"
                : "bg-gray-100 hover:bg-gray-200 border border-gray-200"
            }`}
            title={`${reaction.count} reaction${reaction.count > 1 ? "s" : ""}`}
          >
            <span>{reaction.emoji}</span>
            <span className="font-medium">{reaction.count}</span>
          </button>
        );
      })}

      {/* Add reaction button */}
      <div className="relative">
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
          title="เพิ่ม reaction"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>

        {/* Emoji picker */}
        {showPicker && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowPicker(false)}
            />
            <div className="absolute bottom-full left-0 mb-2 bg-white rounded-lg shadow-lg border p-2 flex gap-1 z-20">
              {EMOJI_OPTIONS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleReactionClick(emoji)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded transition-colors text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
