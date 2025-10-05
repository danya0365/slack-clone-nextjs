"use client";

import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/src/presentation/hooks/useMessages";
import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";
import { useTypingIndicator } from "@/src/presentation/hooks/useTypingIndicator";
import { useSlackStore } from "@/src/store/slackStore";
import { MessageItem } from "@/src/presentation/components/molecules/MessageItem";
import { EditMessageModal } from "@/src/presentation/components/organisms/EditMessageModal";
import type { Message } from "@/src/domain/entities/Message";
import { UserStatus } from "@/src/domain/entities/User";

/**
 * RealtimeMessageList - Component ที่แสดง real-time messages
 * 
 * Features:
 * - Real-time message updates (INSERT, UPDATE, DELETE)
 * - Typing indicators
 * - Auto-scroll to bottom on new messages
 * - Edit/Delete messages
 */
export function RealtimeMessageList() {
  const { messages, loading, updateMessage, deleteMessage, addReaction, removeReaction } = useMessages();
  const { currentUser } = useSlackStore();
  const { getTypingUsersText } = useTypingIndicator();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Enable real-time subscriptions
  useRealtimeMessages();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleEdit = (message: Message) => {
    setEditingMessage(message);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (messageId: string, newContent: string) => {
    await updateMessage(messageId, newContent);
    setEditingMessage(null);
    setIsEditModalOpen(false);
  };

  const handleDelete = async (message: Message) => {
    if (window.confirm("คุณแน่ใจหรือไม่ว่าต้องการลบข้อความนี้?")) {
      await deleteMessage(message.id);
    }
  };

  const handleAddReaction = async (messageId: string, emoji: string) => {
    try {
      await addReaction(messageId, emoji);
    } catch (error) {
      console.error("Failed to add reaction:", error);
    }
  };

  const handleRemoveReaction = async (messageId: string, emoji: string) => {
    try {
      await removeReaction(messageId, emoji);
    } catch (error) {
      console.error("Failed to remove reaction:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col h-full overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>ยังไม่มีข้อความ เริ่มการสนทนาเลย!</p>
            </div>
          ) : (
            messages.map((message) => {
              const isCurrentUserMessage = message.senderId === currentUser?.id;
              
              // Mock sender data (in real app, fetch from users table)
              const sender = {
                id: message.senderId,
                displayName: isCurrentUserMessage ? currentUser?.displayName || "You" : "User",
                email: "",
                avatarUrl: currentUser?.avatarUrl,
                status: UserStatus.ONLINE,
                createdAt: new Date(),
                updatedAt: new Date(),
              };

              return (
                <MessageItem
                  key={message.id}
                  message={message}
                  sender={sender}
                  isCurrentUser={isCurrentUserMessage}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onAddReaction={handleAddReaction}
                  onRemoveReaction={handleRemoveReaction}
                />
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Typing indicator */}
        {getTypingUsersText() && (
          <div className="px-4 py-2 text-sm text-gray-500 italic bg-gray-50 border-t">
            {getTypingUsersText()}
          </div>
        )}
      </div>

      {/* Edit Message Modal */}
      <EditMessageModal
        message={editingMessage}
        isOpen={isEditModalOpen}
        onClose={() => {
          setEditingMessage(null);
          setIsEditModalOpen(false);
        }}
        onSave={handleSaveEdit}
      />
    </>
  );
}
