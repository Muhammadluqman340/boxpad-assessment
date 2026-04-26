'use client';
// Dashboard Page
import { useState } from 'react';
import { TopNav } from '@/components/layout/TopNav';
import { InboxSidebar } from '@/components/layout/InboxSidebar';
import { ConversationList } from '@/components/features/ConversationList';
import { ChatWindow } from '@/components/features/ChatWindow';
import { DetailsPanel } from '@/components/features/DetailsPanel';
import { SplashScreen } from '@/components/features/SplashScreen';
import { useInbox } from '@/hooks/useInbox';
import { SIDEBAR_USERS, CHANNELS } from '@/services/api';

// Mobile view states 
type MobileView = 'list' | 'chat' | 'details';

export default function DashboardPage() {
  const [splashDone, setSplashDone] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('inbox');
  const [activeFilter, setActiveFilter] = useState('all');
  const [mobileView, setMobileView] = useState<MobileView>('list');

  const {
    conversations,
    selected,
    isLoading,
    searchQuery,
    setSearchQuery,
    selectConversation,
    totalCount,
    unassignedCount,
  } = useInbox();

  // When a conversation is selected on mobile, navigate to chat panel
  const handleSelectConversation = (conv: Parameters<typeof selectConversation>[0]) => {
    selectConversation(conv);
    setMobileView('chat');
  };

  // Back from chat list
  const handleBackToList = () => setMobileView('list');

  return (
    <>
      {/* Splash screen  */}
      {!splashDone && (
        <SplashScreen onComplete={() => setSplashDone(true)} />
      )}
      <div className={`
        flex flex-col h-screen bg-white overflow-hidden
        transition-opacity duration-700
        ${splashDone ? 'opacity-100' : 'opacity-0'}
      `}>
        <TopNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          <InboxSidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            totalCount={totalCount}
            unassignedCount={unassignedCount}
            users={SIDEBAR_USERS}
            channels={CHANNELS}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            isLoading={isLoading}
          />
          <ConversationList
            conversations={conversations}
            selectedId={selected?.id}
            onSelect={handleSelectConversation}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isLoading={isLoading}
            hidden={mobileView !== 'list'}
          />
          <ChatWindow
            conversation={selected}
            isLoading={isLoading}
            onBack={handleBackToList}
            hidden={mobileView !== 'chat'}
          />
          <DetailsPanel
            conversation={selected}
            isLoading={isLoading}
            hidden={false}
          />

        </div>
      </div>
    </>
  );
}
