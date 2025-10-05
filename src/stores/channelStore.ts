import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localforage from 'localforage';
import { Channel } from '@/src/domain/entities/Channel';
import { DirectMessage } from '@/src/domain/entities/DirectMessage';
import {
  getChannelsForUser,
  getChannelById,
  getDirectMessagesForUser,
  getDirectMessageById,
} from '@/src/infrastructure/datasources/mock';

/**
 * Channel store state
 */
interface ChannelState {
  channels: Channel[];
  directMessages: DirectMessage[];
  activeChannel: Channel | null;
  activeDirectMessage: DirectMessage | null;
  activeChatType: 'channel' | 'dm' | null;
  loading: boolean;
}

/**
 * Channel store actions
 */
interface ChannelActions {
  setChannels: (channels: Channel[]) => void;
  setDirectMessages: (dms: DirectMessage[]) => void;
  setActiveChannel: (channel: Channel | null) => void;
  setActiveDirectMessage: (dm: DirectMessage | null) => void;
  switchToChannel: (channelId: string) => void;
  switchToDirectMessage: (dmId: string) => void;
  loadChannelsForUser: (workspaceId: string, userId: string) => void;
  loadDirectMessagesForUser: (workspaceId: string, userId: string) => void;
  addChannel: (channel: Channel) => void;
}

/**
 * Channel store
 * Manages channels and direct messages
 */
export const useChannelStore = create<ChannelState & ChannelActions>()(
  persist(
    (set, get) => ({
      // State
      channels: [],
      directMessages: [],
      activeChannel: null,
      activeDirectMessage: null,
      activeChatType: null,
      loading: false,

      // Actions
      setChannels: (channels) => {
        set({ channels });
      },

      setDirectMessages: (dms) => {
        set({ directMessages: dms });
      },

      setActiveChannel: (channel) => {
        set({
          activeChannel: channel,
          activeDirectMessage: null,
          activeChatType: 'channel',
        });
      },

      setActiveDirectMessage: (dm) => {
        set({
          activeDirectMessage: dm,
          activeChannel: null,
          activeChatType: 'dm',
        });
      },

      switchToChannel: (channelId) => {
        const channel = getChannelById(channelId);
        if (channel) {
          set({
            activeChannel: channel,
            activeDirectMessage: null,
            activeChatType: 'channel',
          });
        }
      },

      switchToDirectMessage: (dmId) => {
        const dm = getDirectMessageById(dmId);
        if (dm) {
          set({
            activeDirectMessage: dm,
            activeChannel: null,
            activeChatType: 'dm',
          });
        }
      },

      loadChannelsForUser: (workspaceId, userId) => {
        set({ loading: true });
        try {
          const userChannels = getChannelsForUser(workspaceId, userId);
          set({
            channels: userChannels,
            activeChannel: userChannels[0] || null,
            activeChatType: userChannels[0] ? 'channel' : null,
            loading: false,
          });
        } catch (error) {
          console.error('Error loading channels:', error);
          set({ loading: false });
        }
      },

      loadDirectMessagesForUser: (workspaceId, userId) => {
        set({ loading: true });
        try {
          const userDMs = getDirectMessagesForUser(workspaceId, userId);
          set({
            directMessages: userDMs,
            loading: false,
          });
        } catch (error) {
          console.error('Error loading direct messages:', error);
          set({ loading: false });
        }
      },

      addChannel: (channel) => {
        const { channels } = get();
        set({ channels: [...channels, channel] });
      },
    }),
    {
      name: 'slack-channel-storage',
      storage: createJSONStorage(() => localforage),
      partialize: (state) => ({
        activeChannel: state.activeChannel,
        activeDirectMessage: state.activeDirectMessage,
        activeChatType: state.activeChatType,
      }),
    }
  )
);
