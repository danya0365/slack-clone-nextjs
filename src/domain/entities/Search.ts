import type { Message } from "./Message";
import type { Channel } from "./Channel";
import type { User } from "./User";

export enum SearchType {
  ALL = "all",
  MESSAGES = "messages",
  CHANNELS = "channels",
  USERS = "users",
}

export interface SearchFilter {
  type: SearchType;
  workspaceId?: string;
  channelId?: string;
  dateFrom?: Date;
  dateTo?: Date;
  senderId?: string;
}

export interface SearchResultItem {
  id: string;
  type: SearchType;
  relevance: number;
  data: Message | Channel | User;
  highlights?: string[];
}

export interface SearchResults {
  items: SearchResultItem[];
  total: number;
  hasMore: boolean;
}

export interface SearchQuery {
  query: string;
  filter?: SearchFilter;
  limit?: number;
  offset?: number;
}
