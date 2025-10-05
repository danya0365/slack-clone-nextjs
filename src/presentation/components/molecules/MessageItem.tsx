"use client";

import { Avatar } from "../atoms/Avatar";
import type { Message } from "@/src/domain/entities/Message";
import type { User } from "@/src/domain/entities/User";
import { format } from "date-fns";
import { th } from "date-fns/locale";
import { Reply } from "lucide-react";
import { IconButton } from "../atoms/IconButton";
import { MessageActionsMenu } from "./MessageActionsMenu";
import { EmojiPicker } from "./EmojiPicker";
import { ReactionList } from "./ReactionButton";
import { clsx } from "clsx";

export interface MessageItemProps {
  message: Message;
  sender: User;
  isCurrentUser?: boolean;
  onReply?: (message: Message) => void;
  onAddReaction?: (messageId: string, emoji: string) => void;
  onRemoveReaction?: (messageId: string, emoji: string) => void;
  onEdit?: (message: Message) => void;
  onDelete?: (message: Message) => void;
}

export function MessageItem({
  message,
  sender,
  isCurrentUser = false,
  onReply,
  onAddReaction,
  onRemoveReaction,
  onEdit,
  onDelete,
}: MessageItemProps) {
  const timeString = format(new Date(message.createdAt), "HH:mm", {
    locale: th,
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
  };

  const handleEmojiSelect = (emoji: string) => {
    onAddReaction?.(message.id, emoji);
  };

  const handleAddReaction = (emoji: string) => {
    onAddReaction?.(message.id, emoji);
  };

  const handleRemoveReaction = (emoji: string) => {
    onRemoveReaction?.(message.id, emoji);
  };

  return (
    <div
      className={clsx(
        "group px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",
        message.isDeleted && "opacity-50"
      )}
    >
      <div className="flex gap-3">
        <Avatar
          src={sender.avatarUrl}
          alt={sender.displayName}
          size="md"
          status={sender.status}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-gray-900 dark:text-white">
              {sender.displayName}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{timeString}</span>
            {message.isEdited && (
              <span className="text-xs text-gray-400 dark:text-gray-500">(แก้ไขแล้ว)</span>
            )}
          </div>
          <div className="mt-1">
            {message.isDeleted ? (
              <span className="text-gray-500 dark:text-gray-400 italic">ข้อความนี้ถูกลบแล้ว</span>
            ) : (
              <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap break-words">
                {message.content}
              </p>
            )}
          </div>
          {/* Reactions */}
          <ReactionList
            reactions={message.reactions || []}
            currentUserId={sender.id}
            onAddReaction={handleAddReaction}
            onRemoveReaction={handleRemoveReaction}
          />
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-start gap-1">
          <EmojiPicker onEmojiSelect={handleEmojiSelect} position="bottom" />
          <IconButton size="sm" onClick={() => onReply?.(message)}>
            <Reply className="w-4 h-4" />
          </IconButton>
          <MessageActionsMenu
            message={message}
            isCurrentUser={isCurrentUser}
            onEdit={() => onEdit?.(message)}
            onDelete={() => onDelete?.(message)}
            onCopy={handleCopy}
          />
        </div>
      </div>
    </div>
  );
}
