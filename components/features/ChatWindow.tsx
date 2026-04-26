'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Conversation, ChatMessage } from '@/types/inbox';


const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const MoreIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5" r="1" fill="currentColor"/>
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
    <circle cx="12" cy="19" r="1" fill="currentColor"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);
const LayoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="3" y1="9" x2="21" y2="9"/>
    <line x1="9" y1="21" x2="9" y2="9"/>
  </svg>
);
const ImageIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21"/>
  </svg>
);
const EmojiIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
    <line x1="9" y1="9" x2="9.01" y2="9"/>
    <line x1="15" y1="9" x2="15.01" y2="9"/>
  </svg>
);
const ReplyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 17 4 12 9 7"/>
    <path d="M20 18v-2a4 4 0 00-4-4H4"/>
  </svg>
);
const BoltIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const MicIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/>
    <path d="M19 10v2a7 7 0 01-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);


const SkeletonChat = () => (
  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 animate-pulse">
    <div className="flex justify-center">
      <div className="h-5 w-28 bg-gray-200 rounded-full" />
    </div>
    <div className="flex justify-start"><div className="h-14 w-48 bg-gray-100 rounded-2xl rounded-tl-sm" /></div>
    <div className="flex justify-end"><div className="h-14 w-52 bg-gray-100 rounded-2xl rounded-tr-sm" /></div>
    <div className="flex justify-start"><div className="h-7 w-36 bg-gray-100 rounded-2xl rounded-tl-sm" /></div>
    <div className="flex justify-end"><div className="h-20 w-56 bg-gray-100 rounded-2xl rounded-tr-sm" /></div>
    <div className="flex justify-start"><div className="h-7 w-28 bg-gray-100 rounded-2xl rounded-tl-sm" /></div>
    <div className="flex justify-end"><div className="h-7 w-32 bg-gray-100 rounded-2xl rounded-tr-sm" /></div>
    <div className="flex justify-start"><div className="h-20 w-52 bg-gray-100 rounded-2xl rounded-tl-sm" /></div>
    <div className="flex justify-end"><div className="h-7 w-40 bg-gray-100 rounded-2xl rounded-tr-sm" /></div>
  </div>
);


const Bubble: React.FC<{ msg: ChatMessage }> = ({ msg }) => {
  if (msg.isAgent) {
    return (
      <div className="flex justify-end mb-2.5">
        <div className="max-w-[75%] sm:max-w-[65%]">
          <div className="bg-[#ede9fb] text-gray-800 text-[11px] leading-relaxed px-3 py-2.5 rounded-2xl rounded-tr-sm">
            {msg.content}
          </div>
          <div className="flex items-center justify-end gap-1 mt-0.5 pr-0.5">
            <span className="text-[9px] text-gray-400 tabular-nums">{msg.timestamp}</span>
            <span className="text-blue-500"><CheckIcon /></span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-start mb-2.5">
      <div className="max-w-[75%] sm:max-w-[65%]">
        <div className="bg-gray-100 text-gray-800 text-[11px] leading-relaxed px-3 py-2.5 rounded-2xl rounded-tl-sm">
          {msg.content}
        </div>
        <div className="flex items-center gap-1 mt-0.5 pl-0.5">
          <span className="text-[9px] text-gray-400 tabular-nums">{msg.timestamp}</span>
        </div>
      </div>
    </div>
  );
};


interface ChatWindowProps {
  conversation: Conversation | null;
  isLoading?: boolean;
  onBack?: () => void;
  hidden?: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  conversation,
  isLoading = false,
  onBack,
  hidden = false,
}) => {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages]);

  return (
    <div className={`
      flex-1 flex flex-col bg-white border-r border-gray-200 overflow-hidden min-w-0
      ${hidden ? 'hidden sm:flex' : 'flex'}
    `}>
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-200 flex-shrink-0 gap-2 min-h-[42px]">
        <div className="flex items-center gap-2 min-w-0">
          {/* Back arrow — mobile only */}
          <button
            onClick={onBack}
            className="sm:hidden p-1 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
            aria-label="Back"
          >
            <BackIcon />
          </button>

          {isLoading ? (
            <div className="h-3.5 w-32 bg-gray-200 rounded animate-pulse" />
          ) : (
            <span className="text-sm font-semibold text-gray-900 truncate">
              {conversation?.contact.firstName} {conversation?.contact.lastName}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
            <MoreIcon />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
            <PhoneIcon />
          </button>
          <button className="p-1.5 bg-gray-900 text-white rounded transition-colors">
            <LayoutIcon />
          </button>
        </div>
      </div>

      {/* ── Messages ── */}
      {isLoading ? (
        <SkeletonChat />
      ) : (
        <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4">
          {/* Date pill */}
          <div className="flex justify-center mb-4">
            <span className="text-[10px] text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              28 August 2025
            </span>
          </div>

          {conversation?.messages.map(msg => (
            <Bubble key={msg.id} msg={msg} />
          ))}
          <div ref={bottomRef} />
        </div>
      )}

      {/* ── Input area ── */}
      <div className="border-t border-gray-200 flex-shrink-0">
        <div className="px-3 sm:px-4 py-2.5">
          <input
            type="text"
            placeholder="Type something..."
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full text-[11px] text-gray-700 placeholder-gray-400 outline-none bg-transparent"
          />
        </div>
        {/* Toolbar */}
        <div className="flex items-center justify-between px-3 py-2 border-t border-gray-100">
          <div className="flex items-center gap-2">
            {([<ImageIcon key="i"/>, <EmojiIcon key="e"/>, <ReplyIcon key="r"/>]).map((icon, i) => (
              <button key={i} className="text-gray-400 hover:text-gray-600 transition-colors p-0.5">
                {icon}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="text-gray-400 hover:text-gray-600 transition-colors p-0.5">
              <BoltIcon />
            </button>
            <button className="text-gray-400 hover:text-gray-600 transition-colors p-0.5">
              <MicIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
