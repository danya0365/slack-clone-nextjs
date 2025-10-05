"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/src/infrastructure/supabase/client";
import { useSlackStore } from "@/src/store/slackStore";
import type { User } from "@/src/domain/entities/User";

interface UserListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUser: (user: User) => void;
}

export function UserListModal({ isOpen, onClose, onSelectUser }: UserListModalProps) {
  const { currentWorkspace, currentUser } = useSlackStore();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (isOpen && currentWorkspace) {
      loadWorkspaceUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentWorkspace]);

  const loadWorkspaceUsers = async () => {
    if (!currentWorkspace) return;

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("workspace_members")
        .select(`
          user_id,
          profiles (*)
        `)
        .eq("workspace_id", currentWorkspace.id);

      if (error) throw error;

      interface ProfileData {
        profiles: {
          id: string;
          email: string;
          display_name: string;
          avatar_url?: string;
          status?: string;
          created_at: string;
          updated_at: string;
        };
      }

      const workspaceUsers = (data as ProfileData[] || [])
        .map((item) => {
          if (!item.profiles) return null;
          return {
            id: item.profiles.id,
            email: item.profiles.email,
            displayName: item.profiles.display_name,
            avatarUrl: item.profiles.avatar_url,
            status: item.profiles.status,
            createdAt: new Date(item.profiles.created_at),
            updatedAt: new Date(item.profiles.updated_at),
          } as User;
        })
        .filter((user): user is User => user !== null && user.id !== currentUser?.id);

      setUsers(workspaceUsers);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">เริ่มต้นการสนทนา</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <input
          type="text"
          placeholder="ค้นหาผู้ใช้..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <p className="mt-2 text-gray-600">กำลังโหลด...</p>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            {filteredUsers.length === 0 ? (
              <p className="text-center text-gray-500 py-8">ไม่พบผู้ใช้</p>
            ) : (
              <div className="space-y-2">
                {filteredUsers.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => {
                      onSelectUser(user);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                      {user.displayName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{user.displayName}</p>
                      <p className="text-sm text-gray-500 truncate">{user.email}</p>
                    </div>
                    {user.status && (
                      <span
                        className={`w-3 h-3 rounded-full ${
                          user.status === "online"
                            ? "bg-green-500"
                            : user.status === "away"
                            ? "bg-yellow-500"
                            : "bg-gray-400"
                        }`}
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
