"use client";

import { useState, useEffect, useRef } from "react";
import { X, Search, Loader2 } from "lucide-react";
import { UserListItem } from "../molecules/UserListItem";
import { useConversations } from "@/src/presentation/hooks/useConversations";
import { useSlackStore } from "@/src/store/slackStore";
import type { User } from "@/src/domain/entities/User";
import { UserStatus } from "@/src/domain/entities/User";
import { createClient } from "@/src/infrastructure/supabase/client";

interface StartDMModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * StartDMModal - Modal สำหรับเริ่ม Direct Message ใหม่
 */
export function StartDMModal({ isOpen, onClose }: StartDMModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const { getOrCreateDirectConversation } = useConversations();
  const { currentUser, currentWorkspace, setCurrentConversation } = useSlackStore();
  const supabase = createClient();

  // Load users from workspace
  useEffect(() => {
    if (isOpen && currentWorkspace) {
      loadUsers();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentWorkspace]);

  // Auto-focus search input
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Filter users based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredUsers(users);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = users.filter(
      (user) =>
        user.displayName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
    setFilteredUsers(filtered);
  }, [searchQuery, users]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchQuery("");
        setUsers([]);
        setFilteredUsers([]);
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const loadUsers = async () => {
    if (!currentWorkspace) return;

    setIsLoading(true);
    try {
      // Get workspace members (exclude current user)
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .neq("id", currentUser?.id || "")
        .order("display_name", { ascending: true });

      if (error) throw error;

      const usersList: User[] = (data || []).map((profile) => ({
        id: profile.id,
        displayName: profile.display_name || "Unknown",
        email: profile.email || "",
        avatarUrl: profile.avatar_url || undefined,
        status: (profile.status as UserStatus) || UserStatus.OFFLINE,
        createdAt: new Date(profile.created_at),
        updatedAt: new Date(profile.updated_at),
      }));

      setUsers(usersList);
      setFilteredUsers(usersList);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSearchQuery("");
    setUsers([]);
    setFilteredUsers([]);
    onClose();
  };

  const handleSelectUser = async (user: User) => {
    setIsCreating(true);
    try {
      const conversation = await getOrCreateDirectConversation(user.id);
      setCurrentConversation(conversation);
      handleClose();
    } catch (error) {
      console.error("Failed to create conversation:", error);
      alert("ไม่สามารถสร้างการสนทนาได้ กรุณาลองใหม่");
    } finally {
      setIsCreating(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            เริ่มการสนทนาใหม่
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            disabled={isCreating}
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b dark:border-gray-700">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อหรืออีเมล..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
              disabled={isCreating}
            />
          </div>
        </div>

        {/* User List */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 text-blue-500 dark:text-blue-400 animate-spin" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              {searchQuery ? "ไม่พบผู้ใช้" : "ไม่มีผู้ใช้ในระบบ"}
            </div>
          ) : (
            <div className="space-y-1">
              {filteredUsers.map((user) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  onClick={() => handleSelectUser(user)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {isCreating && (
          <div className="p-4 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>กำลังสร้างการสนทนา...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
