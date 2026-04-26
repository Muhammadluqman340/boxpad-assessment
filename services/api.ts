import { Conversation, Contact, ChatMessage, SidebarUser, Channel } from '@/types/inbox';

const BASE = 'https://jsonplaceholder.typicode.com';

//Static seed data (matches screenshots exactly)

const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-orange-400',
  'bg-purple-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-pink-500',
  'bg-indigo-500',
  'bg-teal-500',
  'bg-red-500',
  'bg-cyan-500',
];

const CONTACT_NAMES = [
  { first: 'Olivia',    last: 'Mckinsey',  email: 'olivia.Mckinsey@gmail.com',  phone: '+1 (312) 555-0134' },
  { first: 'Sara',      last: 'Williams',  email: 'sara.williams@gmail.com',     phone: '+1 (312) 555-0135' },
  { first: 'Frank',     last: 'Thompson',  email: 'frank.thompson@gmail.com',    phone: '+1 (312) 555-0136' },
  { first: 'Grace',     last: 'Lee',       email: 'grace.lee@gmail.com',         phone: '+1 (312) 555-0137' },
  { first: 'Henry',     last: 'Adams',     email: 'henry.adams@gmail.com',       phone: '+1 (312) 555-0138' },
  { first: 'Isabella',  last: 'Martinez',  email: 'isabella.martinez@gmail.com', phone: '+1 (312) 555-0139' },
  { first: 'James',     last: 'Brown',     email: 'james.brown@gmail.com',       phone: '+1 (312) 555-0140' },
  { first: 'Katherine', last: 'White',     email: 'katherine.white@gmail.com',   phone: '+1 (312) 555-0141' },
  { first: 'Lucas',     last: 'Green',     email: 'lucas.green@gmail.com',       phone: '+1 (312) 555-0142' },
  { first: 'Mia',       last: 'Clark',     email: 'mia.clark@gmail.com',         phone: '+1 (312) 555-0143' },
];

const TIMES = ['23:03', '23:06', '22:28', '20:43', '17:27', '16:01', '12:44', '09:02', 'Yesterday', '2 days ago'];

const CONVERSATION_MESSAGES: ChatMessage[][] = [
  [
    { id: 1,  content: 'Hi, I recently joined Fit4Life and I\'m trying to access my workout plan, but I can\'t login. Can you help?', timestamp: '23:05', isAgent: false },
    { id: 2,  content: 'Hello Olivia 👋 I\'m Michael, your AI customer support assistant. Let\'s fix this quickly. Could you confirm the email address?', timestamp: '23:08', isAgent: true },
    { id: 3,  content: 'Yes, it\'s olivia.Mckinsey@gmail.com', timestamp: '23:10', isAgent: false },
    { id: 4,  content: 'Thanks! Looks like your reset wasn\'t completed. I\'ve sent a new link - please check your inbox.', timestamp: '23:10', isAgent: true },
    { id: 5,  content: 'I see it, resetting now...', timestamp: '23:17', isAgent: false },
    { id: 6,  content: 'Done! I\'m logged in. Thanks!', timestamp: '23:28', isAgent: false },
    { id: 7,  content: 'Perfect 🎉 Your plan is ready under "My Programs". Since you\'re starting out, I suggest our Premium Guide - it boosts results and is 20% off here www.Fit4Life.com/Premium', timestamp: '23:28', isAgent: true },
    { id: 8,  content: 'Oh my god 😍 I\'ll try it ASAP, thank you so much!', timestamp: '23:03', isAgent: false },
  ],
];

function buildContact(index: number, id: number): Contact {
  const info = CONTACT_NAMES[index % CONTACT_NAMES.length];
  return {
    id,
    firstName: info.first,
    lastName: info.last,
    email: info.email,
    phone: info.phone,
    avatarColor: AVATAR_COLORS[index % AVATAR_COLORS.length],
    initials: info.first[0] + info.last[0],
  };
}

// API functions 

export async function fetchConversations(): Promise<Conversation[]> {
  const res = await fetch(`${BASE}/posts?_limit=10`);
  if (!res.ok) throw new Error('Failed to fetch conversations');
  const posts: { id: number; userId: number; title: string; body: string }[] = await res.json();

  return posts.map((post, index) => {
    const contact = buildContact(index, post.id);
    const preview = post.body.replace(/\n/g, ' ').slice(0, 50);

    return {
      id: post.id,
      contact,
      lastMessage: preview,
      lastMessageTime: TIMES[index % TIMES.length],
      unreadCount: index === 0 ? 0 : undefined,
      isOpen: true,
      assignee: 'James West',
      team: 'Sales Team',
      labels: index === 0 ? ['Closed Won', 'Chicago'] : [],
      notes: index === 0 ? ['Strong potential for future upgrades'] : [],
      messages: index === 0
        ? CONVERSATION_MESSAGES[0]
        : [
            { id: 1, content: post.body.replace(/\n/g, ' ').slice(0, 80), timestamp: TIMES[index % TIMES.length], isAgent: false },
            { id: 2, content: 'Thank you for reaching out! We\'ll look into this right away.', timestamp: TIMES[index % TIMES.length], isAgent: true },
          ],
    };
  });
}

export async function fetchConversationById(id: number, conversations: Conversation[]): Promise<Conversation | null> {
  return conversations.find(c => c.id === id) ?? null;
}

export const SIDEBAR_USERS: SidebarUser[] = [
  { id: 1, name: 'Sarah Williams',   count: 2,  avatarColor: 'bg-blue-500',   initials: 'SW' },
  { id: 2, name: 'Michael Johnson',  count: 11, avatarColor: 'bg-orange-400', initials: 'MJ' },
  { id: 3, name: 'Emily Davis',      count: 0,  avatarColor: 'bg-purple-500', initials: 'ED' },
  { id: 4, name: 'Christopher Miller', count: 4, avatarColor: 'bg-green-500', initials: 'CM' },
  { id: 5, name: 'Amanda Garcia',    count: 5,  avatarColor: 'bg-yellow-500', initials: 'AG' },
  { id: 6, name: 'Joshua Martinez',  count: 0,  avatarColor: 'bg-pink-500',   initials: 'JM' },
  { id: 7, name: 'Ashley Taylor',    count: 1,  avatarColor: 'bg-indigo-500', initials: 'AT' },
  { id: 8, name: 'Daniel Anderson',  count: 0,  avatarColor: 'bg-teal-500',   initials: 'DA' },
  { id: 9, name: 'Jessica Thomas',   count: 2,  avatarColor: 'bg-red-500',    initials: 'JT' },
];

export const CHANNELS: Channel[] = [
  { id: 1, name: 'Fit4Life', avatarColor: 'bg-green-500',  initials: 'F' },
  { id: 2, name: 'Fit4Life', avatarColor: 'bg-pink-500',   initials: 'F' },
];
