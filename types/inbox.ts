// ─── Core domain types ────────────────────────────────────────────────────────

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarColor: string; // tailwind bg color class
  initials: string;
}

export interface ChatMessage {
  id: number;
  content: string;
  timestamp: string; // "HH:MM"
  isAgent: boolean;   // true = right-side (agent), false = left-side (customer)
  isRead?: boolean;
}

export interface Conversation {
  id: number;
  contact: Contact;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount?: number;
  isOpen: boolean;
  assignee: string;
  team: string;
  labels: string[];
  notes: string[];
  messages: ChatMessage[];
}

export interface SidebarUser {
  id: number;
  name: string;
  count: number;
  avatarColor: string;
  initials: string;
}

export interface Channel {
  id: number;
  name: string;
  avatarColor: string;
  initials: string;
}

export interface InboxState {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
}
