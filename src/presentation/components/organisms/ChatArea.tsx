"use client";

import { useEffect, useRef } from "react";
import { Hash, Lock, User, MoreVertical, Users } from "lucide-react";
import { MessageItem } from "../molecules/MessageItem";
import { MessageInput } from "../molecules/MessageInput";
import { IconButton } from "../atoms/IconButton";
import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";
import { useTypingIndicator } from "@/src/presentation/hooks/useTypingIndicator";
import type { Message } from "@/src/domain/entities/Message";
import type { Channel } from "@/src/domain/entities/Channel";
import type { User as UserType } from "@/src/domain/entities/User";

export interface ChatAreaProps {
  channel?: Channel | null;
  conversation?: { user: UserType } | null;
  messages: Message[];
  users: Map<string, UserType>;
  currentUserId: string;
  onSendMessage: (content: string, files?: File[]) => void;
  onReplyMessage?: (message: Message) => void;
  onAddReaction?: (messageId: string, emoji: string) => void;
  onRemoveReaction?: (messageId: string, emoji: string) => void;
}

export function ChatArea({
  channel,
  conversation,
  messages,
  users,
  currentUserId,
  onSendMessage,
  onReplyMessage,
  onAddReaction,
  onRemoveReaction,
}: ChatAreaProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Real-time subscriptions
  useRealtimeMessages();
  const { sendTypingEvent, getTypingUsersText } = useTypingIndicator();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!channel && !conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Hash className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            เลือกช่องหรือผู้ใช้
          </h3>
          <p className="text-gray-500">
            เลือกช่องหรือผู้ใช้จากด้านซ้ายเพื่อเริ่มการสนทนา
          </p>
        </div>
      </div>
    );
  }

  const title = channel ? channel.name : conversation?.user.displayName || "";
  const icon = channel ? (
    channel.isPrivate ? (
      <Lock className="w-5 h-5" />
    ) : (
      <Hash className="w-5 h-5" />
    )
  ) : (
    <User className="w-5 h-5" />
  );

  return (
    <div className="flex-1 flex flex-col bg-white h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <div>
            <h2 className="font-semibold text-gray-900">{title}</h2>
            {channel && channel.description && (
              <p className="text-xs text-gray-500">{channel.description}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <IconButton size="md">
            <Users className="w-5 h-5" />
          </IconButton>
          <IconButton size="md">
            <MoreVertical className="w-5 h-5" />
          </IconButton>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-gray-500">ยังไม่มีข้อความในที่นี่</p>
              <p className="text-sm text-gray-400 mt-1">
                เริ่มการสนทนาด้วยการส่งข้อความแรก
              </p>
            </div>
          </div>
        ) : (
          <div className="py-4">
            {messages.map((message) => {
              const sender = users.get(message.senderId);
              if (!sender) return null;

              return (
                <MessageItem
                  key={message.id}
                  message={message}
                  sender={sender}
                  isCurrentUser={message.senderId === currentUserId}
                  onReply={onReplyMessage}
                  onAddReaction={onAddReaction}
                  onRemoveReaction={onRemoveReaction}
                />
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Typing Indicator */}
      {getTypingUsersText() && (
        <div className="px-4 py-2 text-sm text-gray-500 italic">
          {getTypingUsersText()}
        </div>
      )}

      {/* Message Input */}
      <MessageInput
        onSend={onSendMessage}
        onTyping={sendTypingEvent}
        placeholder={
          channel
            ? `ข้อความไปยัง #${channel.name}`
            : `ข้อความไปยัง ${conversation?.user.displayName}`
        }
      />
    </div>
  );
}
