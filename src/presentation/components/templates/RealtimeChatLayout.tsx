"use client";

import { useState, useEffect } from "react";
import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";
import { useRealtimeChannels } from "@/src/presentation/hooks/useRealtimeChannels";
import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";
import { useRealtimeConversations } from "@/src/presentation/hooks/useRealtimeConversations";
import { RealtimeMessageList } from "@/src/presentation/components/organisms/RealtimeMessageList";
import { RealtimeChannelList } from "@/src/presentation/components/organisms/RealtimeChannelList";
import { MessageInput } from "@/src/presentation/components/organisms/MessageInput";
import { SearchModal } from "@/src/presentation/components/organisms/SearchModal";
import { StartDMModal } from "@/src/presentation/components/organisms/StartDMModal";
import { MobileHeader } from "@/src/presentation/components/molecules/MobileHeader";
import { useSlackStore } from "@/src/store/slackStore";
import { OnlineStatus } from "@/src/presentation/components/molecules/OnlineStatus";
import { MessageSquarePlus, Menu } from "lucide-react";
import { ThemeToggle } from "@/src/presentation/components/molecules/ThemeToggle";

/**
 * RealtimeChatLayout - Complete real-time chat interface
 * 
 * Features:
 * - Real-time messages
 * - Real-time channels
 * - Online presence
 * - Typing indicators
 * - Auto-updates for all entities
 * - Global search (Cmd/Ctrl + K)
 */
export function RealtimeChatLayout() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isStartDMOpen, setIsStartDMOpen] = useState(false);
  
  const { 
    currentChannel, 
    currentConversation,
    currentWorkspace,
    sidebarOpen,
    toggleSidebar 
  } = useSlackStore();

  // Enable all real-time features
  useRealtimeMessages();
  useRealtimeChannels();
  useRealtimePresence();
  useRealtimeConversations();

  // Keyboard shortcut for search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const currentTarget = currentChannel || currentConversation;

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden">
      {/* Sidebar Overlay (Mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed lg:static inset-y-0 left-0 z-50 w-64 lg:w-64 bg-purple-900 dark:bg-gray-800 text-white transition-transform duration-300 lg:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          {/* Workspace header */}
          <div className="p-4 border-b border-purple-800 dark:border-gray-700">
            <h1 className="text-xl font-bold truncate">
              {currentWorkspace?.name || "Workspace"}
            </h1>
          </div>

          {/* Channels and DMs */}
          <div className="flex-1 overflow-y-auto">
            {/* Start DM Button */}
            <div className="p-2">
              <button
                onClick={() => setIsStartDMOpen(true)}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-purple-200 dark:text-gray-300 hover:text-white hover:bg-purple-800 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>เริ่มการสนทนาใหม่</span>
              </button>
            </div>
            
            <RealtimeChannelList />
          </div>

          {/* User info */}
          <div className="p-4 border-t border-purple-800 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-purple-600 dark:bg-gray-600 flex items-center justify-center">
                👤
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium">Current User</div>
                <OnlineStatus userId="current-user-id" showText />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:ml-0 w-full">
        {/* Mobile Header */}
        <MobileHeader
          title={
            currentChannel?.name ||
            "Direct Message"
          }
          subtitle={currentChannel?.description}
          onMenuClick={toggleSidebar}
          onSearchClick={() => setIsSearchOpen(true)}
        />

        {/* Desktop Header */}
        <header className="hidden lg:flex h-16 bg-white dark:bg-gray-800 border-b dark:border-gray-700 items-center px-4 gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title={sidebarOpen ? "ซ่อน Sidebar" : "แสดง Sidebar"}
          >
            <Menu className="w-5 h-5 text-gray-700 dark:text-gray-200" />
          </button>

          {currentTarget && (
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {currentChannel ? `# ${currentChannel.name}` : "Direct Message"}
              </h2>
              {currentChannel?.description && (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {currentChannel.description}
                </p>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group relative"
              title="ค้นหา (⌘K)"
            >
              <svg
                className="w-5 h-5 text-gray-700 dark:text-gray-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span className="absolute right-0 top-full mt-1 px-2 py-1 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                ⌘K
              </span>
            </button>
            
            {/* Theme Toggle */}
            <ThemeToggle />
            
            <button
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="ตั้งค่า"
            >
              <svg
                className="w-5 h-5 text-gray-700 dark:text-gray-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </button>
          </div>
        </header>

        {/* Messages area */}
        {currentTarget ? (
          <>
            <div className="flex-1 overflow-hidden">
              <RealtimeMessageList />
            </div>

            {/* Message input */}
            <MessageInput />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-700 dark:text-gray-300">
                เริ่มการสนทนา
              </h3>
              <p className="text-sm">
                เลือก channel หรือ conversation จาก sidebar เพื่อเริ่มต้น
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />

      {/* Start DM Modal */}
      <StartDMModal
        isOpen={isStartDMOpen}
        onClose={() => setIsStartDMOpen(false)}
      />
    </div>
  );
}
