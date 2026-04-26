'use client';

import React, { useState } from 'react';
import { Conversation } from '@/types/inbox';


const CollapseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const ChevronDown = ({ open }: { open: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    className={`transition-transform duration-200 flex-shrink-0 ${open ? '' : '-rotate-90'}`}>
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const UserIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);


const Section: React.FC<{
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}> = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 transition-colors"
      >
        <span className="text-[11px] font-semibold text-gray-700">{title}</span>
        <ChevronDown open={open} />
      </button>
      {open && <div className="px-4 pb-3">{children}</div>}
    </div>
  );
};


const Field: React.FC<{
  label: string;
  value: string;
  icon?: React.ReactNode;
}> = ({ label, value, icon }) => (
  <div className="flex items-start justify-between py-1.5 gap-2">
    <span className="text-[10px] text-gray-400 flex-shrink-0 w-[72px] leading-relaxed">{label}</span>
    <div className="flex items-center gap-1.5 flex-1 justify-end min-w-0">
      {icon && <span className="text-gray-400 flex-shrink-0">{icon}</span>}
      <span className="text-[10px] text-gray-700 font-medium text-right truncate">{value}</span>
    </div>
  </div>
);


const SkeletonDetails = () => (
  <div className="animate-pulse p-4 space-y-3">
    {/* Chat Data */}
    <div className="h-3 bg-gray-200 rounded w-14 mb-2" />
    {[1, 2].map(i => (
      <div key={i} className="flex justify-between items-center gap-2">
        <div className="h-2.5 bg-gray-200 rounded w-12" />
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 bg-gray-200 rounded-full" />
          <div className="h-2.5 bg-gray-200 rounded w-16" />
        </div>
      </div>
    ))}
    <div className="h-px bg-gray-100 my-1" />
    {/* Contact Data */}
    <div className="h-3 bg-gray-200 rounded w-18 mb-2" />
    {[1, 2, 3, 4].map(i => (
      <div key={i} className="flex justify-between gap-2">
        <div className="h-2.5 bg-gray-200 rounded w-14" />
        <div className="h-2.5 bg-gray-200 rounded w-20" />
      </div>
    ))}
    <div className="h-px bg-gray-100 my-1" />
    {/* See all */}
    <div className="h-2.5 bg-gray-200 rounded w-10" />
    <div className="h-px bg-gray-100 my-1" />
    {/* Labels */}
    <div className="h-3 bg-gray-200 rounded w-20 mb-2" />
    <div className="flex gap-2">
      <div className="h-5 w-16 bg-gray-200 rounded-full" />
      <div className="h-5 w-14 bg-gray-200 rounded-full" />
    </div>
    <div className="h-px bg-gray-100 my-1" />
    {/* Notes */}
    <div className="h-3 bg-gray-200 rounded w-10 mb-2" />
    <div className="h-7 bg-yellow-50 border border-yellow-100 rounded" />
    <div className="h-10 bg-yellow-50 border border-yellow-100 rounded" />
  </div>
);


interface DetailsPanelProps {
  conversation: Conversation | null;
  isLoading?: boolean;
  hidden?: boolean;
}

export const DetailsPanel: React.FC<DetailsPanelProps> = ({
  conversation,
  isLoading = false,
  hidden = false,
}) => {
  const [noteInput, setNoteInput] = useState('');

  return (
    <div className={`
      bg-white flex flex-col overflow-hidden flex-shrink-0
      w-full sm:w-52 md:w-56 lg:w-52 xl:w-56
      ${hidden ? 'hidden sm:flex' : 'flex'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200 flex-shrink-0">
        <span className="text-[11px] font-bold text-gray-900">Details</span>
        <button className="text-gray-400 hover:text-gray-600 transition-colors">
          <CollapseIcon />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <SkeletonDetails />
        ) : !conversation ? (
          <div className="flex items-center justify-center h-24">
            <p className="text-xs text-gray-400">No conversation selected</p>
          </div>
        ) : (
          <>
            {/* Chat Data */}
            <Section title="Chat Data">
              <Field label="Assignee" value={conversation.assignee} icon={<UserIcon />} />
              <Field label="Team"     value={conversation.team}     icon={<UserIcon />} />
            </Section>

            {/* Contact Data */}
            <Section title="Contact Data">
              <Field label="First Name"   value={conversation.contact.firstName} />
              <Field label="Last Name"    value={conversation.contact.lastName} />
              <Field label="Phone number" value={conversation.contact.phone} />
              <Field label="Email"        value={conversation.contact.email} />
              <button className="text-[10px] text-blue-600 hover:text-blue-700 font-medium mt-1.5 transition-colors">
                See all
              </button>
            </Section>

            {/* Contact Labels */}
            <Section title="Contact Labels">
              <div className="flex flex-wrap gap-1.5 mt-1">
                {conversation.labels.map(label => (
                  <span
                    key={label}
                    className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full border border-gray-300 text-gray-600 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    {label}
                  </span>
                ))}
                <button className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-400 transition-colors">
                  <PlusIcon />
                </button>
              </div>
            </Section>

            {/* Notes */}
            <Section title="Notes">
              <input
                type="text"
                placeholder="Add a note"
                value={noteInput}
                onChange={e => setNoteInput(e.target.value)}
                className="w-full text-[10px] text-gray-600 placeholder-gray-400 bg-yellow-50 border border-yellow-200 rounded px-2 py-1.5 outline-none focus:border-yellow-300 transition-colors mb-1.5"
              />
              {conversation.notes.map((note, i) => (
                <div key={i} className="bg-yellow-50 border border-yellow-200 rounded px-2 py-1.5 text-[10px] text-gray-700 leading-relaxed">
                  {note}
                </div>
              ))}
            </Section>

            {/* Other Chats */}
            <Section title="Other Chats" defaultOpen={false}>
              <div className="flex items-center gap-2 py-1">
                <div className={`w-5 h-5 rounded-full ${conversation.contact.avatarColor} flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0`}>
                  {conversation.contact.initials[0]}
                </div>
                <p className="text-[10px] text-gray-500 truncate flex-1">On my way!</p>
                <span className="text-[9px] text-gray-400 flex-shrink-0">06/06/25</span>
              </div>
            </Section>
          </>
        )}
      </div>
    </div>
  );
};
