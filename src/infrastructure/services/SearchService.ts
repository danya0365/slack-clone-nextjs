import { createClient } from "../supabase/client";
import type { 
  SearchQuery, 
  SearchResults, 
  SearchResultItem, 
  SearchType,
  SearchFilter
} from "@/src/domain/entities/Search";
import type { Message } from "@/src/domain/entities/Message";
import type { Channel } from "@/src/domain/entities/Channel";
import type { User } from "@/src/domain/entities/User";

export class SearchService {
  private supabase = createClient();

  /**
   * Search across all entities
   */
  async search(searchQuery: SearchQuery): Promise<SearchResults> {
    const { query, filter, limit = 20, offset = 0 } = searchQuery;
    
    if (!query || query.trim().length === 0) {
      return { items: [], total: 0, hasMore: false };
    }

    const searchType = filter?.type || "all";
    const results: SearchResultItem[] = [];

    try {
      // Search messages
      if (searchType === "all" || searchType === "messages") {
        const messages = await this.searchMessages(query, filter, limit, offset);
        results.push(...messages);
      }

      // Search channels
      if (searchType === "all" || searchType === "channels") {
        const channels = await this.searchChannels(query, filter, limit, offset);
        results.push(...channels);
      }

      // Search users
      if (searchType === "all" || searchType === "users") {
        const users = await this.searchUsers(query, limit, offset);
        results.push(...users);
      }

      // Sort by relevance
      results.sort((a, b) => b.relevance - a.relevance);

      const total = results.length;
      const hasMore = total >= limit;

      return {
        items: results.slice(0, limit),
        total,
        hasMore,
      };
    } catch (error) {
      console.error("Search error:", error);
      return { items: [], total: 0, hasMore: false };
    }
  }

  /**
   * Search messages
   */
  private async searchMessages(
    query: string, 
    filter?: SearchFilter, 
    limit = 20, 
    offset = 0
  ): Promise<SearchResultItem[]> {
    try {
      let queryBuilder = this.supabase
        .from("messages")
        .select("*")
        .ilike("content", `%${query}%`)
        .eq("is_deleted", false)
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      // Apply filters
      if (filter?.workspaceId) {
        // This would require joining with channels table
        // For now, we'll skip this filter
      }
      
      if (filter?.channelId) {
        queryBuilder = queryBuilder.eq("channel_id", filter.channelId);
      }

      if (filter?.senderId) {
        queryBuilder = queryBuilder.eq("sender_id", filter.senderId);
      }

      if (filter?.dateFrom) {
        queryBuilder = queryBuilder.gte("created_at", filter.dateFrom.toISOString());
      }

      if (filter?.dateTo) {
        queryBuilder = queryBuilder.lte("created_at", filter.dateTo.toISOString());
      }

      const { data, error } = await queryBuilder;

      if (error) throw error;

      return (data || []).map((item) => ({
        id: item.id,
        type: "messages" as SearchType,
        relevance: this.calculateRelevance(query, item.content),
        data: {
          id: item.id,
          senderId: item.sender_id,
          content: item.content,
          messageType: item.message_type,
          channelId: item.channel_id,
          conversationId: item.conversation_id,
          parentMessageId: item.parent_message_id,
          isEdited: item.is_edited,
          isDeleted: item.is_deleted,
          createdAt: new Date(item.created_at),
          updatedAt: new Date(item.updated_at),
        } as Message,
        highlights: this.getHighlights(query, item.content),
      }));
    } catch (error) {
      console.error("Search messages error:", error);
      return [];
    }
  }

  /**
   * Search channels
   */
  private async searchChannels(
    query: string, 
    filter?: SearchFilter, 
    limit = 20, 
    offset = 0
  ): Promise<SearchResultItem[]> {
    try {
      let queryBuilder = this.supabase
        .from("channels")
        .select("*")
        .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      if (filter?.workspaceId) {
        queryBuilder = queryBuilder.eq("workspace_id", filter.workspaceId);
      }

      const { data, error } = await queryBuilder;

      if (error) throw error;

      return (data || []).map((item) => ({
        id: item.id,
        type: "channels" as SearchType,
        relevance: this.calculateRelevance(query, `${item.name} ${item.description || ""}`),
        data: {
          id: item.id,
          workspaceId: item.workspace_id,
          name: item.name,
          description: item.description,
          isPrivate: item.is_private,
          createdBy: item.created_by,
          createdAt: new Date(item.created_at),
          updatedAt: new Date(item.updated_at),
        } as Channel,
        highlights: this.getHighlights(query, `${item.name} ${item.description || ""}`),
      }));
    } catch (error) {
      console.error("Search channels error:", error);
      return [];
    }
  }

  /**
   * Search users
   */
  private async searchUsers(query: string, limit = 20, offset = 0): Promise<SearchResultItem[]> {
    try {
      const { data, error } = await this.supabase
        .from("profiles")
        .select("*")
        .or(`display_name.ilike.%${query}%,email.ilike.%${query}%`)
        .order("display_name", { ascending: true })
        .range(offset, offset + limit - 1);

      if (error) throw error;

      return (data || []).map((item) => ({
        id: item.id,
        type: "users" as SearchType,
        relevance: this.calculateRelevance(query, `${item.display_name} ${item.email}`),
        data: {
          id: item.id,
          email: item.email,
          displayName: item.display_name,
          avatarUrl: item.avatar_url,
          status: item.status,
          statusText: item.status_text,
          createdAt: new Date(item.created_at),
          updatedAt: new Date(item.updated_at),
        } as User,
        highlights: this.getHighlights(query, `${item.display_name} ${item.email}`),
      }));
    } catch (error) {
      console.error("Search users error:", error);
      return [];
    }
  }

  /**
   * Calculate relevance score
   */
  private calculateRelevance(query: string, text: string): number {
    const lowerQuery = query.toLowerCase();
    const lowerText = text.toLowerCase();
    
    // Exact match = highest score
    if (lowerText === lowerQuery) return 100;
    
    // Starts with query = high score
    if (lowerText.startsWith(lowerQuery)) return 80;
    
    // Contains whole query = medium score
    if (lowerText.includes(lowerQuery)) return 60;
    
    // Contains words from query = lower score
    const queryWords = lowerQuery.split(" ");
    const matchingWords = queryWords.filter(word => lowerText.includes(word));
    return (matchingWords.length / queryWords.length) * 40;
  }

  /**
   * Get highlighted portions of text
   */
  private getHighlights(query: string, text: string): string[] {
    const lowerQuery = query.toLowerCase();
    const lowerText = text.toLowerCase();
    const index = lowerText.indexOf(lowerQuery);
    
    if (index === -1) return [];
    
    const start = Math.max(0, index - 20);
    const end = Math.min(text.length, index + query.length + 20);
    const highlight = text.substring(start, end);
    
    return [
      (start > 0 ? "..." : "") + 
      highlight + 
      (end < text.length ? "..." : "")
    ];
  }
}

export const searchService = new SearchService();
