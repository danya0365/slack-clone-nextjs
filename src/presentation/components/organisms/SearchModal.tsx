"use client";

import { useState, useEffect, useRef } from "react";
import { useSearch } from "@/src/presentation/hooks/useSearch";
import { SearchResultItem } from "@/src/presentation/components/molecules/SearchResultItem";
import { SearchType, SearchResultItem as SearchResult } from "@/src/domain/entities/Search";
import type { Message } from "@/src/domain/entities/Message";
import type { Channel } from "@/src/domain/entities/Channel";
import { useSlackStore } from "@/src/store/slackStore";
import { X, Search, Loader2 } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * SearchModal - Modal สำหรับค้นหา messages, channels, users
 */
export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<SearchType>("all" as SearchType);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { 
    results, 
    isSearching, 
    error, 
    search, 
    clearSearch 
  } = useSearch();

  const {
    setCurrentChannel,
    currentWorkspace,
  } = useSlackStore();

  // Auto-focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Search when query changes (with debounce)
  useEffect(() => {
    if (!searchQuery.trim()) {
      clearSearch();
      return;
    }

    const timeoutId = setTimeout(() => {
      search(searchQuery, {
        type: selectedType,
        workspaceId: currentWorkspace?.id,
      });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, selectedType, currentWorkspace?.id, search, clearSearch]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchQuery("");
        clearSearch();
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, clearSearch]);

  const handleClose = () => {
    setSearchQuery("");
    clearSearch();
    onClose();
  };

  const handleResultClick = (result: SearchResult) => {
    if (result.type === "channels") {
      const channel = result.data as Channel;
      setCurrentChannel(channel);
      handleClose();
    } else if (result.type === "messages") {
      const message = result.data as Message;
      // Navigate to the channel/conversation where the message is
      if (message.channelId) {
        // Would need to fetch the channel first
        // For now, just close the modal
        handleClose();
      }
    } else if (result.type === "users") {
      // Could open DM with user
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black bg-opacity-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 p-4 border-b dark:border-gray-700">
          <Search className="w-5 h-5 text-gray-400 dark:text-gray-500" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาข้อความ, channels, ผู้ใช้..."
            className="flex-1 outline-none text-lg bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 px-4 py-2 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          {[
            { value: "all" as SearchType, label: "ทั้งหมด" },
            { value: "messages" as SearchType, label: "ข้อความ" },
            { value: "channels" as SearchType, label: "Channels" },
            { value: "users" as SearchType, label: "ผู้ใช้" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setSelectedType(tab.value)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                selectedType === tab.value
                  ? "bg-purple-600 dark:bg-purple-700 text-white"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto">
          {/* Loading */}
          {isSearching && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-purple-600 dark:text-purple-400" />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="p-4 text-center text-red-600 dark:text-red-400">
              <p>{error}</p>
            </div>
          )}

          {/* No query */}
          {!searchQuery && !isSearching && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500 dark:text-gray-400">
              <Search className="w-12 h-12 mb-4 text-gray-300 dark:text-gray-600" />
              <p className="text-lg font-medium">ค้นหาอะไรก็ได้</p>
              <p className="text-sm mt-2">พิมพ์เพื่อเริ่มค้นหาข้อความ, channels หรือผู้ใช้</p>
            </div>
          )}

          {/* No results */}
          {searchQuery && !isSearching && results.items.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500 dark:text-gray-400">
              <Search className="w-12 h-12 mb-4 text-gray-300 dark:text-gray-600" />
              <p className="text-lg font-medium">ไม่พบผลลัพธ์</p>
              <p className="text-sm mt-2">ลองค้นหาด้วยคำค้นอื่น</p>
            </div>
          )}

          {/* Results list */}
          {!isSearching && results.items.length > 0 && (
            <div>
              <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border-b dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  พบ {results.total} ผลลัพธ์
                </p>
              </div>
              {results.items.map((result) => (
                <SearchResultItem
                  key={`${result.type}-${result.id}`}
                  result={result}
                  onClick={() => handleResultClick(result)}
                />
              ))}
              {results.hasMore && (
                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">มีผลลัพธ์เพิ่มเติม...</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-4">
            <span>💡 เคล็ดลับ: กด ESC เพื่อปิด</span>
            <span>•</span>
            <span>Enter เพื่อเปิดผลลัพธ์แรก</span>
          </div>
        </div>
      </div>
    </div>
  );
}
