"use client";

import localforage from "localforage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Channel } from "../domain/entities/Channel";
import type { Conversation } from "../domain/entities/DirectMessage";
import type { Message } from "../domain/entities/Message";
import type { User } from "../domain/entities/User";
import type { Workspace } from "../domain/entities/Workspace";

interface SlackState {
  // User state
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;

  // Workspace state
  workspaces: Workspace[];
  currentWorkspace: Workspace | null;
  setWorkspaces: (workspaces: Workspace[]) => void;
  setCurrentWorkspace: (workspace: Workspace | null) => void;

  // Channel state
  channels: Channel[];
  currentChannel: Channel | null;
  setChannels: (channels: Channel[]) => void;
  setCurrentChannel: (channel: Channel | null) => void;

  // Direct messages state
  conversations: Conversation[];
  currentConversation: Conversation | null;
  setConversations: (conversations: Conversation[]) => void;
  setCurrentConversation: (conversation: Conversation | null) => void;

  // Messages state
  messages: Message[];
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessage: (messageId: string, updates: Partial<Message>) => void;
  deleteMessage: (messageId: string) => void;

  // UI state
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Thread state
  threadMessages: Message[];
  currentThreadParentId: string | null;
  setThreadMessages: (messages: Message[]) => void;
  setCurrentThreadParentId: (parentId: string | null) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  currentUser: null,
  workspaces: [],
  currentWorkspace: null,
  channels: [],
  currentChannel: null,
  conversations: [],
  currentConversation: null,
  messages: [],
  sidebarOpen: true,
  threadMessages: [],
  currentThreadParentId: null,
};

export const useSlackStore = create<SlackState>()(
  persist(
    (set) => ({
      ...initialState,

      // User actions
      setCurrentUser: (user) => set({ currentUser: user }),

      // Workspace actions
      setWorkspaces: (workspaces) => set({ workspaces }),
      setCurrentWorkspace: (workspace) =>
        set({
          currentWorkspace: workspace,
          currentChannel: null,
          currentConversation: null,
        }),

      // Channel actions
      setChannels: (channels) => set({ channels }),
      setCurrentChannel: (channel) =>
        set({
          currentChannel: channel,
          currentConversation: null,
          messages: [],
        }),

      // Conversation actions
      setConversations: (conversations) => set({ conversations }),
      setCurrentConversation: (conversation) =>
        set({
          currentConversation: conversation,
          currentChannel: null,
          messages: [],
        }),

      // Message actions
      setMessages: (messages) => set({ messages }),
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      updateMessage: (messageId, updates) =>
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === messageId ? { ...msg, ...updates } : msg
          ),
        })),
      deleteMessage: (messageId) =>
        set((state) => ({
          messages: state.messages.filter((msg) => msg.id !== messageId),
        })),

      // UI actions
      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      // Thread actions
      setThreadMessages: (messages) => set({ threadMessages: messages }),
      setCurrentThreadParentId: (parentId) =>
        set({ currentThreadParentId: parentId }),

      // Reset
      reset: () => set(initialState),
    }),
    {
      name: "slack-storage",
      storage: createJSONStorage(() => localforage),
    }
  )
);
