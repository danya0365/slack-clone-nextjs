"use client";

import { useState, useRef, KeyboardEvent } from "react";
import { Send, Paperclip, Smile } from "lucide-react";
import { IconButton } from "../atoms/IconButton";
import { clsx } from "clsx";

export interface MessageInputProps {
  onSend: (content: string, files?: File[]) => void;
  onTyping?: () => void;
  placeholder?: string;
  disabled?: boolean;
}

export function MessageInput({
  onSend,
  onTyping,
  placeholder = "พิมพ์ข้อความ...",
  disabled = false,
}: MessageInputProps) {
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (content.trim() && !disabled) {
      onSend(content.trim());
      setContent("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.currentTarget;
    target.style.height = "auto";
    target.style.height = `${Math.min(target.scrollHeight, 200)}px`;
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <div className="flex items-end gap-2">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              onTyping?.();
            }}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className={clsx(
              "w-full px-4 py-3 pr-24 border border-gray-300 rounded-lg resize-none",
              "focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent",
              "disabled:bg-gray-100 disabled:cursor-not-disturbed",
              "max-h-[200px] overflow-y-auto"
            )}
          />
          <div className="absolute right-2 bottom-2 flex items-center gap-1">
            <IconButton size="sm" type="button">
              <Paperclip className="w-4 h-4" />
            </IconButton>
            <IconButton size="sm" type="button">
              <Smile className="w-4 h-4" />
            </IconButton>
          </div>
        </div>
        <IconButton
          size="md"
          variant="solid"
          onClick={handleSend}
          disabled={!content.trim() || disabled}
        >
          <Send className="w-5 h-5" />
        </IconButton>
      </div>
      <p className="mt-2 text-xs text-gray-500">
        <kbd className="px-1.5 py-0.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded">
          Enter
        </kbd>{" "}
        เพื่อส่ง •{" "}
        <kbd className="px-1.5 py-0.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded">
          Shift + Enter
        </kbd>{" "}
        เพื่อขึ้นบรรทัดใหม่
      </p>
    </div>
  );
}
