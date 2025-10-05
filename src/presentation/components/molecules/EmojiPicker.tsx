"use client";

import { useState, useRef, useEffect } from "react";
import { Smile } from "lucide-react";

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  position?: "top" | "bottom";
}

const POPULAR_EMOJIS = [
  "👍", "❤️", "😂", "😮", "😢", "🙏",
  "👏", "🔥", "🎉", "✅", "❌", "👀",
  "💯", "💪", "🚀", "⭐", "💡", "🎯",
];

const EMOJI_CATEGORIES = {
  "พื้นฐาน": ["😀", "😁", "😂", "🤣", "😃", "😄", "😅", "😆", "😊", "😇"],
  "หัวใจ": ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔"],
  "มือ": ["👍", "👎", "👌", "✌️", "🤞", "🤟", "🤘", "👏", "🙌", "🤝"],
  "สัญลักษณ์": ["✅", "❌", "⭐", "💯", "🔥", "💡", "🚀", "🎯", "🎉", "⚡"],
};

/**
 * EmojiPicker - Emoji picker component
 */
export function EmojiPicker({ onEmojiSelect, position = "top" }: EmojiPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("ยอดนิยม");
  const pickerRef = useRef<HTMLDivElement>(null);

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleEmojiClick = (emoji: string) => {
    onEmojiSelect(emoji);
    setIsOpen(false);
  };

  const getEmojis = () => {
    if (activeTab === "ยอดนิยม") {
      return POPULAR_EMOJIS;
    }
    return EMOJI_CATEGORIES[activeTab as keyof typeof EMOJI_CATEGORIES] || [];
  };

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        title="เพิ่ม Emoji"
      >
        <Smile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      </button>

      {isOpen && (
        <div
          className={`absolute ${
            position === "top" ? "bottom-full mb-2" : "top-full mt-2"
          } right-0 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50`}
        >
          {/* Tabs */}
          <div className="flex items-center gap-1 p-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
            <button
              onClick={() => setActiveTab("ยอดนิยม")}
              className={`px-3 py-1.5 text-sm rounded transition-colors whitespace-nowrap ${
                activeTab === "ยอดนิยม"
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              ยอดนิยม
            </button>
            {Object.keys(EMOJI_CATEGORIES).map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-3 py-1.5 text-sm rounded transition-colors whitespace-nowrap ${
                  activeTab === category
                    ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Emoji Grid */}
          <div className="p-3 max-h-64 overflow-y-auto">
            <div className="grid grid-cols-8 gap-1">
              {getEmojis().map((emoji, index) => (
                <button
                  key={`${emoji}-${index}`}
                  onClick={() => handleEmojiClick(emoji)}
                  className="text-2xl p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  title={emoji}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Quick reactions */}
          <div className="p-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">ใช้บ่อย:</p>
            <div className="flex flex-wrap gap-1">
              {POPULAR_EMOJIS.slice(0, 6).map((emoji, index) => (
                <button
                  key={`quick-${emoji}-${index}`}
                  onClick={() => handleEmojiClick(emoji)}
                  className="text-xl p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
