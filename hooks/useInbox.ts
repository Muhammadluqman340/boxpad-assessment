'use client';

import { useState, useEffect, useCallback } from 'react';
import { Conversation } from '@/types/inbox';
import { fetchConversations } from '@/services/api';

export function useInbox() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchConversations();
      setConversations(data);
      // Auto-select first conversation
      setSelected(data[0] ?? null);
    } catch {
      setError('Failed to load conversations.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectConversation = useCallback((conv: Conversation) => {
    setSelected(conv);
  }, []);

  const filtered = conversations.filter(c =>
    searchQuery === '' ||
    `${c.contact.firstName} ${c.contact.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCount = conversations.length;
  const unassignedCount = 5;

  return {
    conversations: filtered,
    allConversations: conversations,
    selected,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    selectConversation,
    totalCount,
    unassignedCount,
    reload: load,
  };
}
