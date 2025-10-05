"use client";

import { useState, useRef, useEffect } from "react";
import { useMessages } from "@/src/presentation/hooks/useMessages";
import { useTypingIndicator } from "@/src/presentation/hooks/useTypingIndicator";
import { useFileUpload } from "@/src/presentation/hooks/useFileUpload";
import { FileUploadButton } from "@/src/presentation/components/molecules/FileUploadButton";
import { FilePreviewItem } from "@/src/presentation/components/molecules/FilePreviewItem";
import { UploadStatus } from "@/src/domain/entities/File";

interface MessageInputProps {
  placeholder?: string;
  onMessageSent?: () => void;
}

/**
 * MessageInput - Input component with typing indicator and file upload support
 * 
 * Features:
 * - Send messages with Enter key
 * - Multiline support with Shift+Enter
 * - Auto-resize textarea
 * - Typing indicator broadcast
 * - File upload with preview
 * - Multiple file attachments
 * - Mobile responsive design
 */
export function MessageInput({ 
  placeholder = "พิมพ์ข้อความ...",
  onMessageSent 
}: MessageInputProps) {
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage } = useMessages();
  const { sendTypingEvent } = useTypingIndicator();
  const { uploads, uploadFile, clearUpload, clearAll } = useFileUpload();

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [message]);

  const handleFileSelect = async (files: File[]) => {
    for (const file of files) {
      const metadata = await uploadFile(file);
      if (metadata) {
        setAttachedFiles(prev => [...prev, metadata.id]);
      }
    }
  };

  const handleRemoveFile = (fileId: string) => {
    setAttachedFiles(prev => prev.filter(id => id !== fileId));
    clearUpload(fileId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedMessage = message.trim();
    const hasAttachments = attachedFiles.length > 0;
    
    if (!trimmedMessage && !hasAttachments) return;
    if (isSending) return;

    // Check if all uploads are completed
    const hasUploadingFiles = uploads.some(
      upload => upload.status === UploadStatus.UPLOADING
    );
    if (hasUploadingFiles) {
      alert("กรุณารอให้การอัพโหลดไฟล์เสร็จสิ้น");
      return;
    }

    setIsSending(true);
    try {
      // TODO: Send message with attachments
      // For now, just send the message text
      if (trimmedMessage) {
        await sendMessage(trimmedMessage);
      }
      
      setMessage("");
      setAttachedFiles([]);
      clearAll();
      onMessageSent?.();
    } catch (error) {
      console.error("Failed to send message:", error);
      alert("ไม่สามารถส่งข้อความได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Send on Enter, new line on Shift+Enter
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    sendTypingEvent();
  };

  const hasContent = message.trim() || attachedFiles.length > 0;

  return (
    <form onSubmit={handleSubmit} className="border-t dark:border-gray-700 bg-white dark:bg-gray-800 p-2 sm:p-4">
      {/* File Previews */}
      {uploads.length > 0 && (
        <div className="mb-2 space-y-2 max-h-60 overflow-y-auto">
          {uploads.map((upload, index) => (
            <FilePreviewItem
              key={`${upload.file.name}-${index}`}
              upload={upload}
              onRemove={() => handleRemoveFile(upload.file.name)}
            />
          ))}
        </div>
      )}

      {/* Input area */}
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          {/* File upload button */}
          <FileUploadButton
            onFileSelect={handleFileSelect}
            disabled={isSending}
          />
          
          {/* Message textarea */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={isSending}
            rows={1}
            className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          
          {/* Send button */}
          <button
            type="submit"
            disabled={!hasContent || isSending}
            className={`px-3 sm:px-6 py-2 rounded-lg font-medium text-sm sm:text-base transition-colors whitespace-nowrap ${
              hasContent && !isSending
                ? "bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
                : "bg-gray-200 text-gray-400 dark:bg-gray-700 dark:text-gray-500 cursor-not-allowed"
            }`}
          >
            {isSending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span className="hidden sm:inline">ส่ง...</span>
              </div>
            ) : (
              <>
                <span className="hidden sm:inline">ส่ง</span>
                <span className="sm:hidden">📤</span>
              </>
            )}
          </button>
        </div>

        {/* Helper text - hidden on mobile */}
        <div className="hidden sm:block text-xs text-gray-500 dark:text-gray-400">
          <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded border border-gray-300 dark:border-gray-600">Enter</kbd> เพื่อส่ง,{" "}
          <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded border border-gray-300 dark:border-gray-600">Shift</kbd> +{" "}
          <kbd className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded border border-gray-300 dark:border-gray-600">Enter</kbd> เพื่อขึ้นบรรทัดใหม่
        </div>
      </div>
    </form>
  );
}
