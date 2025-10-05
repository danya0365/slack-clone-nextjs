# Real-time Updates Guide

คู่มือการใช้งาน Real-time Features ใน Slack Next.js Application

## 📋 Overview

แอปพลิเคชันใช้ **Supabase Realtime** เพื่อให้มีการอัพเดทข้อมูลแบบ real-time สำหรับ:
- ✉️ **Messages** - ข้อความใหม่, แก้ไข, ลบ
- 📢 **Channels** - สร้าง, แก้ไข, ลบ channels
- 💬 **Conversations** - Direct messages และการสนทนาส่วนตัว
- 👤 **Presence** - สถานะออนไลน์/ออฟไลน์ของผู้ใช้
- ⌨️ **Typing Indicators** - แสดงว่าใครกำลังพิมพ์

## 🏗️ Architecture

### Custom Hooks

#### 1. `useRealtimeMessages`
Subscribe to real-time message updates (INSERT, UPDATE, DELETE)

```typescript
import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";

function MyComponent() {
  // เพียงเรียกใช้ hook จะทำให้มี real-time updates อัตโนมัติ
  useRealtimeMessages();
  
  const { messages } = useSlackStore();
  // messages จะอัพเดทอัตโนมัติเมื่อมีการเปลี่ยนแปลง
}
```

**Features:**
- ✅ Subscribe ตาม current channel หรือ conversation
- ✅ Handle INSERT, UPDATE, DELETE events
- ✅ Auto-cleanup subscriptions on unmount

#### 2. `useRealtimeChannels`
Subscribe to real-time channel updates

```typescript
import { useRealtimeChannels } from "@/src/presentation/hooks/useRealtimeChannels";

function ChannelList() {
  useRealtimeChannels();
  
  const { channels } = useSlackStore();
  // channels จะอัพเดทเมื่อมีการสร้าง/แก้ไข/ลบ channel
}
```

#### 3. `useRealtimeConversations`
Subscribe to real-time conversation updates

```typescript
import { useRealtimeConversations } from "@/src/presentation/hooks/useRealtimeConversations";

function ConversationList() {
  useRealtimeConversations();
  
  const { conversations } = useSlackStore();
}
```

#### 4. `useRealtimePresence`
Track online/offline status of users

```typescript
import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";

function UserList() {
  const { onlineUsers, isUserOnline } = useRealtimePresence();
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>
          {user.name}
          {isUserOnline(user.id) && <span>🟢 Online</span>}
        </div>
      ))}
    </div>
  );
}
```

#### 5. `useTypingIndicator`
Show typing indicators

```typescript
import { useTypingIndicator } from "@/src/presentation/hooks/useTypingIndicator";

function MessageInput() {
  const { sendTypingEvent, getTypingUsersText } = useTypingIndicator();
  
  return (
    <div>
      <input onChange={() => sendTypingEvent()} />
      <div>{getTypingUsersText()}</div>
    </div>
  );
}
```

## 🎨 Ready-to-use Components

### RealtimeMessageList
แสดงรายการข้อความพร้อม real-time updates

```typescript
import { RealtimeMessageList } from "@/src/presentation/components/organisms/RealtimeMessageList";

<RealtimeMessageList />
```

### RealtimeChannelList
แสดงรายการ channels พร้อม real-time updates

```typescript
import { RealtimeChannelList } from "@/src/presentation/components/organisms/RealtimeChannelList";

<RealtimeChannelList />
```

### OnlineStatus
แสดงสถานะออนไลน์ของผู้ใช้

```typescript
import { OnlineStatus } from "@/src/presentation/components/molecules/OnlineStatus";

<OnlineStatus userId={user.id} showText />
```

## 🔧 Repository Methods

### MessageRepository

```typescript
// Subscribe to channel messages
const channel = messageRepo.subscribeToChannelMessages(channelId, {
  onInsert: (message) => console.log("New message:", message),
  onUpdate: (message) => console.log("Updated:", message),
  onDelete: (messageId) => console.log("Deleted:", messageId),
});

// Cleanup
channel.unsubscribe();
```

## 🚀 Quick Start

### 1. Enable Real-time in Your Page/Component

```typescript
"use client";

import { useRealtimeMessages } from "@/src/presentation/hooks/useRealtimeMessages";
import { useRealtimeChannels } from "@/src/presentation/hooks/useRealtimeChannels";
import { useRealtimePresence } from "@/src/presentation/hooks/useRealtimePresence";

export default function ChatPage() {
  // Enable all real-time features
  useRealtimeMessages();
  useRealtimeChannels();
  useRealtimePresence();
  
  return (
    <div>
      {/* Your UI components */}
    </div>
  );
}
```

### 2. Use Pre-built Components

```typescript
import { RealtimeMessageList } from "@/src/presentation/components/organisms/RealtimeMessageList";
import { RealtimeChannelList } from "@/src/presentation/components/organisms/RealtimeChannelList";

export default function ChatPage() {
  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-gray-50">
        <RealtimeChannelList />
      </aside>
      <main className="flex-1">
        <RealtimeMessageList />
      </main>
    </div>
  );
}
```

## ⚙️ Configuration

### Supabase Realtime Setup

Ensure Realtime is enabled in your Supabase project:

1. Go to **Database** → **Replication**
2. Enable replication for tables: `messages`, `channels`, `conversations`, `conversation_members`
3. Configure RLS policies to allow subscriptions

### Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 🎯 Best Practices

### 1. Cleanup Subscriptions
Hooks automatically cleanup subscriptions on unmount. No manual cleanup needed!

### 2. Optimize Re-renders
Use `useMemo` and `useCallback` when necessary:

```typescript
const filteredMessages = useMemo(
  () => messages.filter(m => !m.isDeleted),
  [messages]
);
```

### 3. Handle Connection States
Monitor connection status:

```typescript
useEffect(() => {
  const supabase = createClient();
  
  supabase.channel('connection').on(
    'system',
    { event: 'system' },
    (payload) => {
      console.log('Connection status:', payload);
    }
  ).subscribe();
}, []);
```

### 4. Error Handling
Wrap subscriptions in try-catch:

```typescript
try {
  useRealtimeMessages();
} catch (error) {
  console.error('Realtime error:', error);
  // Fallback to polling or show error message
}
```

## 🔍 Debugging

### Enable Realtime Logs

```typescript
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(url, key, {
  realtime: {
    log_level: 'debug' // 'debug' | 'info' | 'warn' | 'error'
  }
});
```

### Check Subscription Status

```typescript
const channel = supabase.channel('my-channel');

channel.subscribe((status) => {
  console.log('Subscription status:', status);
  // 'SUBSCRIBED' | 'TIMED_OUT' | 'CLOSED' | 'CHANNEL_ERROR'
});
```

## 📊 Performance Tips

1. **Limit subscriptions**: Only subscribe to data you need
2. **Use filters**: Filter at database level, not client
3. **Debounce typing events**: Already implemented in `useTypingIndicator`
4. **Batch updates**: Group rapid changes together

## 🐛 Troubleshooting

### Messages not updating in real-time?
- Check Supabase Realtime is enabled
- Verify RLS policies allow subscriptions
- Check browser console for errors
- Ensure `useRealtimeMessages()` is called in component

### Presence not working?
- Verify workspace and user are set in store
- Check network connectivity
- Presence updates every 30 seconds

### Performance issues?
- Reduce number of active subscriptions
- Use pagination for large message lists
- Implement virtual scrolling for long lists

## 📚 Additional Resources

- [Supabase Realtime Docs](https://supabase.com/docs/guides/realtime)
- [Zustand State Management](https://github.com/pmndrs/zustand)
- [Next.js App Router](https://nextjs.org/docs/app)

## 🎉 Summary

Real-time features are now fully integrated:
- ✅ Message updates (INSERT, UPDATE, DELETE)
- ✅ Channel management
- ✅ Conversation tracking
- ✅ Online presence
- ✅ Typing indicators
- ✅ Pre-built components
- ✅ Custom hooks
- ✅ Repository methods

All hooks handle subscriptions and cleanup automatically. Just call the hook and enjoy real-time updates! 🚀
