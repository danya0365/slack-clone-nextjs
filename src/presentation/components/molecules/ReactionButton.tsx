"use client";

import type { MessageReaction } from "@/src/domain/entities/Message";

interface ReactionButtonProps {
  reaction: {
    emoji: string;
    count: number;
    userIds: string[];
  };
  currentUserId?: string;
  onToggle: () => void;
}

/**
 * ReactionButton - แสดง reaction พร้อม count และ highlight ถ้า user กดแล้ว
 */
export function ReactionButton({
  reaction,
  currentUserId,
  onToggle,
}: ReactionButtonProps) {
  const hasReacted = currentUserId && reaction.userIds.includes(currentUserId);

  return (
    <button
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm border transition-all ${
        hasReacted
          ? "bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800"
          : "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
      }`}
      title={`${reaction.count} คน`}
    >
      <span className="text-base leading-none">{reaction.emoji}</span>
      <span className="font-medium text-xs">{reaction.count}</span>
    </button>
  );
}

interface ReactionListProps {
  reactions: MessageReaction[];
  currentUserId?: string;
  onAddReaction: (emoji: string) => void;
  onRemoveReaction: (emoji: string) => void;
}

/**
 * ReactionList - แสดงรายการ reactions ทั้งหมดของข้อความ
 */
export function ReactionList({
  reactions,
  currentUserId,
  onAddReaction,
  onRemoveReaction,
}: ReactionListProps) {
  if (!reactions || reactions.length === 0) return null;

  // Group reactions by emoji
  const groupedReactions = reactions.reduce((acc, reaction) => {
    if (!acc[reaction.emoji]) {
      acc[reaction.emoji] = {
        emoji: reaction.emoji,
        count: 0,
        userIds: [],
      };
    }
    acc[reaction.emoji].count++;
    acc[reaction.emoji].userIds.push(reaction.userId);
    return acc;
  }, {} as Record<string, { emoji: string; count: number; userIds: string[] }>);

  const handleToggle = (emoji: string) => {
    const reaction = groupedReactions[emoji];
    const hasReacted = currentUserId && reaction.userIds.includes(currentUserId);

    if (hasReacted) {
      onRemoveReaction(emoji);
    } else {
      onAddReaction(emoji);
    }
  };

  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {Object.values(groupedReactions).map((reaction) => (
        <ReactionButton
          key={reaction.emoji}
          reaction={reaction}
          currentUserId={currentUserId}
          onToggle={() => handleToggle(reaction.emoji)}
        />
      ))}
    </div>
  );
}
