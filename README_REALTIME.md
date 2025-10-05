# 🚀 Real-time Updates Implementation

## ✨ Overview

ระบบ Real-time Updates สำหรับแอปพลิเคชัน Slack Clone โดยใช้ **Supabase Realtime** และ **Zustand** สำหรับ state management

### ⚡ Features ที่รองรับ

- ✉️ **Real-time Messages** - ข้อความอัพเดทแบบทันที (INSERT, UPDATE, DELETE)
- 📢 **Real-time Channels** - Channel สร้าง/แก้ไข/ลบแบบ real-time
- 💬 **Real-time Conversations** - Direct messages อัพเดทอัตโนมัติ
- 👤 **Presence** - ติดตามสถานะ online/offline ของผู้ใช้
- ⌨️ **Typing Indicators** - แสดงว่าใครกำลังพิมพ์
- 🎭 **Message Reactions** - เพิ่ม/ลบ reactions แบบ real-time

---

## 📁 File Structure

```
src/
├── presentation/
│   ├── hooks/
│   │   ├── useRealtimeMessages.ts       # Real-time message updates
│   │   ├── useRealtimeChannels.ts       # Real-time channel updates
│   │   ├── useRealtimeConversations.ts  # Real-time conversation updates
│   │   ├── useRealtimePresence.ts       # Online presence tracking
│   │   └── useTypingIndicator.ts        # Typing indicator support
│   │
│   └── components/
│       ├── organisms/
│       │   ├── RealtimeMessageList.tsx      # Message list component
│       │   ├── RealtimeChannelList.tsx      # Channel list component
│       │   ├── MessageInput.tsx             # Input with typing support
│       │   └── templates/
│       │       └── RealtimeChatLayout.tsx   # Complete chat layout
│       │
│       └── molecules/
│           ├── OnlineStatus.tsx         # User online status indicator
│           ├── UserAvatar.tsx           # Avatar with presence
│           └── MessageReactions.tsx     # Message reactions
│
├── domain/
│   └── repositories/
│       └── MessageRepository.ts         # Added real-time methods
│
└── infrastructure/
    └── repositories/
        └── SupabaseMessageRepository.ts # Real-time implementation

app/
└── (main)/
    └── chat/
        └── page.tsx                     # Example chat page
```

---

## 🎯 Quick Start

### 1. ใช้งานในหน้าเพจ

```typescript
// app/(main)/chat/page.tsx
import { RealtimeChatLayout } from "@/src/presentation/components/templates/RealtimeChatLayout";

export default function ChatPage() {
  return <RealtimeChatLayout />;
}
```

### 2. ใช้ hooks แยกส่วน

```typescript
"use client";

import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";
import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";
import { useSlackStore } from "@/src/store/slackStore";

export function MyComponent() {
  // Enable real-time features
  useRealtimeMessages();
  useRealtimePresence();
  
  const { messages, currentChannel } = useSlackStore();
  
  return (
    <div>
      {/* Your UI */}
    </div>
  );
}
```

### 3. ใช้ pre-built components

```typescript
import { RealtimeMessageList } from "@/src/presentation/components/organisms/RealtimeMessageList";
import { MessageInput } from "@/src/presentation/components/organisms/MessageInput";
import { OnlineStatus } from "@/src/presentation/components/molecules/OnlineStatus";

export function ChatInterface() {
  return (
    <div>
      <RealtimeMessageList />
      <MessageInput />
      <OnlineStatus userId="user-123" showText />
    </div>
  );
}
```

---

## 🔧 Hooks API

### useRealtimeMessages()
Subscribe to message updates for current channel/conversation

```typescript
import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";

function MessageView() {
  useRealtimeMessages(); // Auto-subscribes based on currentChannel/currentConversation
  
  const { messages } = useSlackStore();
  // messages will update in real-time
}
```

**Events handled:**
- INSERT - เพิ่มข้อความใหม่
- UPDATE - แก้ไขข้อความ
- DELETE - ลบข้อความ

### useRealtimeChannels()
Subscribe to channel updates for current workspace

```typescript
import { useRealtimeChannels } from "@/src/presentation/hooks/useRealtimeChannels";

function ChannelList() {
  useRealtimeChannels();
  
  const { channels } = useSlackStore();
  // channels will update when created/updated/deleted
}
```

### useRealtimeConversations()
Subscribe to conversation updates

```typescript
import { useRealtimeConversations } from "@/src/presentation/hooks/useRealtimeConversations";

function ConversationList() {
  useRealtimeConversations();
  
  const { conversations } = useSlackStore();
}
```

### useRealtimePresence()
Track online/offline status

```typescript
import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";

function UserList() {
  const { onlineUsers, isUserOnline } = useRealtimePresence();
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>
          {user.name}
          {isUserOnline(user.id) && <span>🟢</span>}
        </div>
      ))}
      <p>Online: {onlineUsers.size} users</p>
    </div>
  );
}
```

**Returns:**
- `onlineUsers: Set<string>` - Set of online user IDs
- `isUserOnline: (userId: string) => boolean` - Check if user is online

### useTypingIndicator()
Show typing indicators

```typescript
import { useTypingIndicator } from "@/src/presentation/hooks/useTypingIndicator";

function MessageInput() {
  const { sendTypingEvent, getTypingUsersText, typingUsers } = useTypingIndicator();
  
  return (
    <div>
      <input onChange={() => sendTypingEvent()} />
      <div>{getTypingUsersText()}</div>
    </div>
  );
}
```

**Returns:**
- `sendTypingEvent: () => void` - Send typing event (debounced)
- `getTypingUsersText: () => string` - Get formatted typing text
- `typingUsers: TypingUser[]` - Array of users currently typing

---

## 🎨 Components

### RealtimeMessageList

แสดงรายการข้อความพร้อม real-time updates

```typescript
import { RealtimeMessageList } from "@/src/presentation/components/organisms/RealtimeMessageList";

<RealtimeMessageList />
```

**Features:**
- Auto-scroll to bottom on new messages
- Shows typing indicators
- Displays edit/delete status
- Optimistic UI updates

### RealtimeChannelList

แสดงรายการ channels พร้อม real-time updates

```typescript
import { RealtimeChannelList } from "@/src/presentation/components/organisms/RealtimeChannelList";

<RealtimeChannelList />
```

**Features:**
- Real-time channel creation
- Channel updates
- Active channel highlighting
- Private channel indicators

### MessageInput

Input component พร้อม typing indicator

```typescript
import { MessageInput } from "@/src/presentation/components/organisms/MessageInput";

<MessageInput 
  placeholder="Type a message..."
  onMessageSent={() => console.log('Sent!')}
/>
```

**Features:**
- Auto-resize textarea
- Send on Enter, new line on Shift+Enter
- Typing indicator broadcast
- File upload (placeholder)
- Emoji picker (placeholder)

### OnlineStatus

แสดงสถานะออนไลน์

```typescript
import { OnlineStatus } from "@/src/presentation/components/molecules/OnlineStatus";

<OnlineStatus userId="user-123" showText />
```

**Props:**
- `userId: string` - User ID to check
- `showText?: boolean` - Show "ออนไลน์/ออฟไลน์" text

### UserAvatar

Avatar พร้อมสถานะ online

```typescript
import { UserAvatar } from "@/src/presentation/components/molecules/UserAvatar";

<UserAvatar 
  userId="user-123"
  userName="John Doe"
  size="md"
  showOnlineStatus
/>
```

**Props:**
- `userId: string` - User ID
- `userName?: string` - Display name
- `avatarUrl?: string` - Avatar image URL
- `size?: "sm" | "md" | "lg"` - Avatar size
- `showOnlineStatus?: boolean` - Show online indicator

### MessageReactions

Real-time reactions

```typescript
import { MessageReactions } from "@/src/presentation/components/molecules/MessageReactions";

<MessageReactions 
  messageId="msg-123"
  reactions={[
    { emoji: "👍", count: 5, userIds: ["user1", "user2"] }
  ]}
/>
```

---

## 🔌 Repository Methods

### MessageRepository

```typescript
// Subscribe to channel messages
const channel = messageRepo.subscribeToChannelMessages(channelId, {
  onInsert: (message) => {
    console.log("New message:", message);
  },
  onUpdate: (message) => {
    console.log("Updated message:", message);
  },
  onDelete: (messageId) => {
    console.log("Deleted:", messageId);
  },
});

// Cleanup
channel.unsubscribe();
```

---

## ⚙️ Configuration

### 1. Supabase Setup

Enable Realtime in Supabase:

```sql
-- Enable Realtime for tables
alter publication supabase_realtime add table messages;
alter publication supabase_realtime add table channels;
alter publication supabase_realtime add table conversations;
alter publication supabase_realtime add table conversation_members;
```

### 2. RLS Policies

Ensure users can subscribe to their data:

```sql
-- Example: Messages RLS policy
create policy "Users can view messages in their channels"
on messages for select
using (
  channel_id in (
    select channel_id from channel_members where user_id = auth.uid()
  )
  or conversation_id in (
    select conversation_id from conversation_members where user_id = auth.uid()
  )
);
```

### 3. Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

---

## 🎯 Best Practices

### 1. ✅ DO: Use hooks at component level

```typescript
function ChatPage() {
  useRealtimeMessages();  // ✅ Good
  
  return <MessageList />;
}
```

### 2. ❌ DON'T: Subscribe in useEffect manually

```typescript
function ChatPage() {
  useEffect(() => {
    // ❌ Avoid - use hooks instead
    const subscription = supabase.channel('messages')...
  }, []);
}
```

### 3. ✅ DO: Clean up automatically

Hooks handle cleanup automatically - no manual `unsubscribe` needed!

### 4. ✅ DO: Optimize re-renders

```typescript
const filteredMessages = useMemo(
  () => messages.filter(m => !m.isDeleted),
  [messages]
);
```

### 5. ❌ DON'T: Subscribe to too much data

Subscribe only to what you need:

```typescript
// ✅ Good - filtered subscription
filter: `channel_id=eq.${channelId}`

// ❌ Bad - subscribing to all messages
filter: null
```

---

## 🐛 Troubleshooting

### Messages not updating?

1. Check Supabase Realtime is enabled
2. Verify RLS policies allow subscriptions
3. Check browser console for errors
4. Ensure hook is called in component

### Presence not working?

1. Verify `currentWorkspace` and `currentUser` are set
2. Check network connectivity
3. Presence updates every 30 seconds

### Performance issues?

1. Limit subscriptions to necessary data
2. Use pagination for large lists
3. Implement virtual scrolling
4. Monitor with React DevTools

---

## 📊 Performance Tips

1. **Limit subscriptions** - Only subscribe to active channels
2. **Use filters** - Filter at database level
3. **Debounce typing** - Already implemented (300ms)
4. **Batch updates** - Zustand batches state updates automatically
5. **Memoize** - Use `useMemo` for expensive computations

---

## 🔒 Security

1. **RLS Policies** - Always enforce row-level security
2. **Authentication** - Validate user auth before subscriptions
3. **Rate Limiting** - Implement in Supabase Edge Functions
4. **Input Validation** - Sanitize user inputs

---

## 📚 Related Documentation

- [Supabase Realtime](https://supabase.com/docs/guides/realtime)
- [Zustand](https://github.com/pmndrs/zustand)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com)

---

## 🎉 Summary

### ✅ สิ่งที่สร้างเสร็จแล้ว

- ✅ Real-time message updates (INSERT, UPDATE, DELETE)
- ✅ Real-time channel management
- ✅ Real-time conversations
- ✅ Online presence tracking
- ✅ Typing indicators
- ✅ Custom hooks สำหรับทุก feature
- ✅ Pre-built components พร้อมใช้
- ✅ Complete chat layout
- ✅ Repository methods
- ✅ Documentation และ examples

### 🚀 วิธีใช้งาน

```typescript
// เพียง 3 บรรทัด ก็ได้ real-time chat แล้ว!
import { RealtimeChatLayout } from "@/src/presentation/components/templates/RealtimeChatLayout";

export default function ChatPage() {
  return <RealtimeChatLayout />;
}
```

---

Made with ❤️ using Supabase Realtime, Next.js, and Zustand
