"use client";

import { useState, useCallback } from "react";
import { searchService } from "@/src/infrastructure/services/SearchService";
import type { 
  SearchQuery, 
  SearchResults, 
  SearchFilter, 
  SearchType 
} from "@/src/domain/entities/Search";

export function useSearch() {
  const [results, setResults] = useState<SearchResults>({ 
    items: [], 
    total: 0, 
    hasMore: false 
  });
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  /**
   * Perform search
   */
  const search = useCallback(async (
    searchQuery: string,
    filter?: SearchFilter,
    limit = 20,
    offset = 0
  ) => {
    if (!searchQuery || searchQuery.trim().length === 0) {
      setResults({ items: [], total: 0, hasMore: false });
      setQuery("");
      return;
    }

    setIsSearching(true);
    setError(null);
    setQuery(searchQuery);

    try {
      const searchParams: SearchQuery = {
        query: searchQuery,
        filter,
        limit,
        offset,
      };

      const searchResults = await searchService.search(searchParams);
      setResults(searchResults);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการค้นหา");
      setResults({ items: [], total: 0, hasMore: false });
    } finally {
      setIsSearching(false);
    }
  }, []);

  /**
   * Search messages only
   */
  const searchMessages = useCallback(async (
    searchQuery: string,
    channelId?: string,
    limit = 20
  ) => {
    const filter: SearchFilter = {
      type: "messages" as SearchType,
      channelId,
    };
    await search(searchQuery, filter, limit);
  }, [search]);

  /**
   * Search channels only
   */
  const searchChannels = useCallback(async (
    searchQuery: string,
    workspaceId?: string,
    limit = 20
  ) => {
    const filter: SearchFilter = {
      type: "channels" as SearchType,
      workspaceId,
    };
    await search(searchQuery, filter, limit);
  }, [search]);

  /**
   * Search users only
   */
  const searchUsers = useCallback(async (
    searchQuery: string,
    limit = 20
  ) => {
    const filter: SearchFilter = {
      type: "users" as SearchType,
    };
    await search(searchQuery, filter, limit);
  }, [search]);

  /**
   * Clear search results
   */
  const clearSearch = useCallback(() => {
    setResults({ items: [], total: 0, hasMore: false });
    setQuery("");
    setError(null);
  }, []);

  /**
   * Load more results
   */
  const loadMore = useCallback(async (
    filter?: SearchFilter,
    limit = 20
  ) => {
    if (!query || !results.hasMore || isSearching) return;

    setIsSearching(true);
    setError(null);

    try {
      const searchParams: SearchQuery = {
        query,
        filter,
        limit,
        offset: results.items.length,
      };

      const newResults = await searchService.search(searchParams);
      
      setResults(prev => ({
        items: [...prev.items, ...newResults.items],
        total: prev.total + newResults.total,
        hasMore: newResults.hasMore,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการโหลดเพิ่ม");
    } finally {
      setIsSearching(false);
    }
  }, [query, results.items.length, results.hasMore, isSearching]);

  return {
    results,
    isSearching,
    error,
    query,
    search,
    searchMessages,
    searchChannels,
    searchUsers,
    clearSearch,
    loadMore,
  };
}
