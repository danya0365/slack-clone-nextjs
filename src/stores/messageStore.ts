import { create } from 'zustand';
import { Message } from '@/src/domain/entities/Message';
import { Reaction } from '@/src/domain/entities/Reaction';
import {
  getMessagesForChannel,
  getThreadReplies,
  getReactionsForMessage,
} from '@/src/infrastructure/datasources/mock';

/**
 * Message store state
 */
interface MessageState {
  messages: Message[];
  threadMessages: Map<string, Message[]>;
  reactions: Map<string, Reaction[]>;
  loading: boolean;
  hasMore: boolean;
  selectedThreadMessageId: string | null;
}

/**
 * Message store actions
 */
interface MessageActions {
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessage: (messageId: string, content: string) => void;
  deleteMessage: (messageId: string) => void;
  loadMessagesForChannel: (channelId: string) => void;
  loadThreadReplies: (messageId: string) => void;
  loadReactions: (messageId: string) => void;
  addReaction: (reaction: Reaction) => void;
  removeReaction: (reactionId: string) => void;
  setSelectedThreadMessage: (messageId: string | null) => void;
  loadMore: () => void;
}

/**
 * Message store
 * Manages messages, threads, and reactions
 */
export const useMessageStore = create<MessageState & MessageActions>()(
  (set, get) => ({
    // State
    messages: [],
    threadMessages: new Map(),
    reactions: new Map(),
    loading: false,
    hasMore: false,
    selectedThreadMessageId: null,

    // Actions
    setMessages: (messages) => {
      set({ messages });
    },

    addMessage: (message) => {
      const { messages } = get();
      set({ messages: [...messages, message] });
    },

    updateMessage: (messageId, content) => {
      const { messages } = get();
      const message = messages.find((msg) => msg.id === messageId);
      if (message) {
        message.edit(content);
        // Trigger re-render
        set({ messages: [...messages] });
      }
    },

    deleteMessage: (messageId) => {
      const { messages } = get();
      const message = messages.find((msg) => msg.id === messageId);
      if (message) {
        message.delete();
        // Trigger re-render
        set({ messages: [...messages] });
      }
    },

    loadMessagesForChannel: (channelId) => {
      set({ loading: true });
      try {
        const channelMessages = getMessagesForChannel(channelId);
        
        // Load reactions for all messages
        const reactionsMap = new Map<string, Reaction[]>();
        channelMessages.forEach((msg) => {
          const msgReactions = getReactionsForMessage(msg.id);
          if (msgReactions.length > 0) {
            reactionsMap.set(msg.id, msgReactions);
          }
        });

        set({
          messages: channelMessages,
          reactions: reactionsMap,
          loading: false,
        });
      } catch (error) {
        console.error('Error loading messages:', error);
        set({ loading: false });
      }
    },

    loadThreadReplies: (messageId) => {
      try {
        const replies = getThreadReplies(messageId);
        const { threadMessages } = get();
        const newThreadMessages = new Map(threadMessages);
        newThreadMessages.set(messageId, replies);
        set({ threadMessages: newThreadMessages });
      } catch (error) {
        console.error('Error loading thread replies:', error);
      }
    },

    loadReactions: (messageId) => {
      try {
        const msgReactions = getReactionsForMessage(messageId);
        const { reactions } = get();
        const newReactions = new Map(reactions);
        newReactions.set(messageId, msgReactions);
        set({ reactions: newReactions });
      } catch (error) {
        console.error('Error loading reactions:', error);
      }
    },

    addReaction: (reaction) => {
      const { reactions } = get();
      const newReactions = new Map(reactions);
      const messageReactions = newReactions.get(reaction.messageId) || [];
      messageReactions.push(reaction);
      newReactions.set(reaction.messageId, messageReactions);
      set({ reactions: newReactions });
    },

    removeReaction: (reactionId) => {
      const { reactions } = get();
      const newReactions = new Map(reactions);
      
      // Find and remove the reaction
      newReactions.forEach((messageReactions, messageId) => {
        const filtered = messageReactions.filter((r) => r.id !== reactionId);
        if (filtered.length !== messageReactions.length) {
          newReactions.set(messageId, filtered);
        }
      });
      
      set({ reactions: newReactions });
    },

    setSelectedThreadMessage: (messageId) => {
      set({ selectedThreadMessageId: messageId });
      if (messageId) {
        get().loadThreadReplies(messageId);
      }
    },

    loadMore: () => {
      // Implement pagination logic here
      console.log('Load more messages');
    },
  })
);
