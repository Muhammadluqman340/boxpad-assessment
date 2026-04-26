'use client';

import React from 'react';
import { Conversation } from '@/types/inbox';


const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const FilterIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
    <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);
const ChevronDown = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const ListIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
    <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);


const SkeletonRow = () => (
  <div className="flex items-start gap-2.5 px-3 py-3 border-b border-gray-100 animate-pulse">
    <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"/>
    <div className="flex-1 min-w-0 space-y-1.5">
      <div className="flex justify-between">
        <div className="h-2.5 bg-gray-200 rounded w-20"/>
        <div className="h-2 bg-gray-200 rounded w-7"/>
      </div>
      <div className="h-2 bg-gray-100 rounded w-full"/>
    </div>
  </div>
);

// Conversation row 

const ConversationRow = ({
  conversation, isSelected, onClick,
}: {
  conversation: Conversation;
  isSelected: boolean;
  onClick: () => void;
}) => {
  const { contact, lastMessage, lastMessageTime } = conversation;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      className={`
        flex items-start gap-2.5 px-3 py-2.5 border-b border-gray-100
        cursor-pointer transition-colors select-none
        ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}
      `}
    >
      {/* Avatar */}
      <div className={`
        w-8 h-8 rounded-full ${contact.avatarColor} flex-shrink-0
        flex items-center justify-center text-white text-xs font-bold
      `}>
        {contact.initials[0]}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-1 mb-0.5">
          <span className="text-[11px] font-semibold text-gray-900 truncate">
            {contact.firstName} {contact.lastName}
          </span>
          <span className="text-[10px] text-gray-400 flex-shrink-0 tabular-nums">
            {lastMessageTime}
          </span>
        </div>
        <p className="text-[10px] text-gray-500 truncate leading-relaxed">
          {lastMessage}
        </p>
      </div>
    </div>
  );
};

//Main 
interface ConversationListProps {
  conversations: Conversation[];
  selectedId?: number;
  onSelect: (conv: Conversation) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isLoading?: boolean;
  agentName?: string;
  /** On mobile, hide this panel when a conversation is selected */
  hidden?: boolean;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  conversations, selectedId, onSelect,
  searchQuery, onSearchChange,
  isLoading = false,
  agentName = 'Michael Johnson',
  hidden = false,
}) => {
  return (
    <div className={`
      flex flex-col bg-white border-r border-gray-200 overflow-hidden flex-shrink-0
      w-full sm:w-56 md:w-60 lg:w-56 xl:w-64
      ${hidden ? 'hidden sm:flex' : 'flex'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-1.5 min-w-0">
          <ListIcon />
          <span className="text-[11px] font-semibold text-gray-800 truncate">{agentName}</span>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-0.5 flex-shrink-0">
          <EditIcon />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded px-2.5 py-1.5">
          <SearchIcon />
          <input
            type="text"
            placeholder="Search Chat"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="flex-1 bg-transparent text-[11px] text-gray-700 placeholder-gray-400 outline-none min-w-0"
          />
          <button className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0">
            <FilterIcon />
          </button>
        </div>
      </div>

      {/* Sort bar */}
      {!isLoading && (
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 flex-shrink-0">
          <button className="flex items-center gap-1 text-[11px] font-medium text-gray-700 hover:text-gray-900 transition-colors">
            Open <ChevronDown />
          </button>
          <button className="flex items-center gap-1 text-[11px] font-medium text-gray-700 hover:text-gray-900 transition-colors">
            Newest <ChevronDown />
          </button>
        </div>
      )}

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading
          ? Array.from({ length: 9 }).map((_, i) => <SkeletonRow key={i} />)
          : conversations.length === 0
            ? <div className="flex items-center justify-center h-24"><p className="text-xs text-gray-400">No conversations</p></div>
            : conversations.map(conv => (
                <ConversationRow
                  key={conv.id}
                  conversation={conv}
                  isSelected={selectedId === conv.id}
                  onClick={() => onSelect(conv)}
                />
              ))
        }
      </div>
    </div>
  );
};
