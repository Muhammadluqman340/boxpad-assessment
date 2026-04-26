'use client';

import React, { useState } from 'react';
import { SidebarUser, Channel } from '@/types/inbox';

// ─── Icons ────────────────────────────────────────────────────────────────────

const MyInboxIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const AllIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
  </svg>
);
const UnassignedIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/>
    <path d="M6 20v-2a4 4 0 014-4h4a4 4 0 014 4v2"/>
  </svg>
);
const TeamIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);
const ChevronDown = ({ open }: { open: boolean }) => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    className={`transition-transform duration-200 flex-shrink-0 ${open ? '' : '-rotate-90'}`}>
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

// ─── Skeleton ─────────────────────────────────────────────────────────────────

const SidebarSkeleton = () => (
  <div className="p-3 space-y-2 animate-pulse">
    <div className="h-3.5 bg-gray-200 rounded w-10 mb-3"/>
    {[1,2,3].map(i => (
      <div key={i} className="flex items-center gap-2 py-1">
        <div className="w-3 h-3 bg-gray-200 rounded-full"/>
        <div className="h-2.5 bg-gray-200 rounded flex-1"/>
      </div>
    ))}
    <div className="h-3 bg-gray-200 rounded w-10 mt-4"/>
    {[1,2].map(i => (
      <div key={i} className="flex items-center gap-2 py-1">
        <div className="w-3 h-3 bg-gray-200 rounded-full"/>
        <div className="h-2.5 bg-gray-200 rounded flex-1"/>
      </div>
    ))}
    <div className="h-7 bg-gray-100 rounded mt-4"/>
    {[1,2,3,4].map(i => <div key={i} className="h-2.5 bg-gray-100 rounded mt-2"/>)}
  </div>
);

// ─── Nav item ─────────────────────────────────────────────────────────────────

const NavItem = ({
  id, icon, label, count, active, onClick,
}: {
  id: string; icon: React.ReactNode; label: string;
  count?: number; active: boolean; onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`
      w-full flex items-center justify-between px-2 py-1.5 rounded text-[11px] font-medium
      transition-colors group
      ${active ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
    `}
  >
    <div className="flex items-center gap-2 min-w-0">
      <span className={`flex-shrink-0 ${active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'}`}>
        {icon}
      </span>
      <span className="truncate">{label}</span>
    </div>
    {count !== undefined && count > 0 && (
      <span className={`text-[10px] font-semibold flex-shrink-0 ml-1 ${active ? 'text-blue-600' : 'text-gray-500'}`}>
        {count}
      </span>
    )}
  </button>
);

// ─── Section header ───────────────────────────────────────────────────────────

const SectionHeader = ({ label, open, onToggle }: { label: string; open: boolean; onToggle: () => void }) => (
  <button
    onClick={onToggle}
    className="w-full flex items-center justify-between text-[11px] font-semibold text-gray-500 hover:text-gray-700 transition-colors py-1 mb-0.5"
  >
    <span>{label}</span>
    <ChevronDown open={open} />
  </button>
);

// ─── Component ────────────────────────────────────────────────────────────────

interface InboxSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  totalCount: number;
  unassignedCount: number;
  users: SidebarUser[];
  channels: Channel[];
  activeFilter: string;
  onFilterChange: (f: string) => void;
  isLoading?: boolean;
}

export const InboxSidebar: React.FC<InboxSidebarProps> = ({
  isOpen, onClose,
  totalCount, unassignedCount,
  users, channels,
  activeFilter, onFilterChange,
  isLoading = false,
}) => {
  const [teamsOpen,    setTeamsOpen]    = useState(true);
  const [usersOpen,    setUsersOpen]    = useState(true);
  const [channelsOpen, setChannelsOpen] = useState(true);

  const handleFilter = (f: string) => {
    onFilterChange(f);
    onClose(); // close drawer on mobile after selection
  };

  const content = (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Mobile close button */}
      <div className="flex items-center justify-between px-3 pt-3 pb-1 lg:hidden">
        <span className="text-xs font-bold text-gray-800">Menu</span>
        <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-700 transition-colors">
          <XIcon />
        </button>
      </div>

      <div className="p-3 flex-1">
        {isLoading ? <SidebarSkeleton /> : (
          <>
            {/* Inbox title */}
            <p className="text-xs font-bold text-gray-900 mb-2">Inbox</p>

            {/* Primary */}
            <div className="space-y-0.5 mb-3">
              <NavItem id="my-inbox"   icon={<MyInboxIcon />}   label="My Inbox"   active={activeFilter==='my-inbox'}   onClick={() => handleFilter('my-inbox')} />
              <NavItem id="all"        icon={<AllIcon />}        label="All"        count={totalCount}       active={activeFilter==='all'}        onClick={() => handleFilter('all')} />
              <NavItem id="unassigned" icon={<UnassignedIcon />} label="Unassigned" count={unassignedCount}   active={activeFilter==='unassigned'} onClick={() => handleFilter('unassigned')} />
            </div>

            {/* Teams */}
            <SectionHeader label="Teams" open={teamsOpen} onToggle={() => setTeamsOpen(o => !o)} />
            {teamsOpen && (
              <div className="space-y-0.5 mb-3">
                <NavItem id="sales"            icon={<TeamIcon />} label="Sales"            count={7}  active={activeFilter==='sales'}            onClick={() => handleFilter('sales')} />
                <NavItem id="customer-support" icon={<TeamIcon />} label="Customer Support" count={16} active={activeFilter==='customer-support'} onClick={() => handleFilter('customer-support')} />
              </div>
            )}

            {/* Users */}
            <SectionHeader label="Users" open={usersOpen} onToggle={() => setUsersOpen(o => !o)} />
            {usersOpen && (
              <div className="space-y-0.5 mb-3">
                {users.map(u => (
                  <NavItem
                    key={u.id}
                    id={`user-${u.id}`}
                    icon={
                      <div className={`w-3.5 h-3.5 rounded-full ${u.avatarColor} flex items-center justify-center text-white text-[8px] font-bold`}>
                        {u.initials[0]}
                      </div>
                    }
                    label={u.name}
                    count={u.count || undefined}
                    active={activeFilter === `user-${u.id}`}
                    onClick={() => handleFilter(`user-${u.id}`)}
                  />
                ))}
              </div>
            )}

            {/* Channels */}
            <SectionHeader label="Channels" open={channelsOpen} onToggle={() => setChannelsOpen(o => !o)} />
            {channelsOpen && (
              <div className="space-y-0.5">
                {channels.map(ch => (
                  <button
                    key={ch.id}
                    onClick={() => handleFilter(`channel-${ch.id}`)}
                    className={`
                      w-full flex items-center gap-2 px-2 py-1.5 rounded text-[11px] font-medium transition-colors
                      ${activeFilter === `channel-${ch.id}`
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                      }
                    `}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full ${ch.avatarColor} flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0`}>
                      {ch.initials}
                    </div>
                    <span className="truncate">{ch.name}</span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar — drawer on mobile, static on desktop */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-48 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        lg:static lg:translate-x-0 lg:z-auto lg:w-44 xl:w-48 lg:flex-shrink-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {content}
      </aside>
    </>
  );
};
