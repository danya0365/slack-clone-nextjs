# TODO: Slack Clone Development Plan

## Overview
สร้างแอพแชทสไตล์ Slack โดยใช้ Next.js (App Router), TypeScript, Clean Architecture และ Mock Data ในระยะแรก

## Tech Stack
- **Frontend**: Next.js 15 (App Router), TypeScript, React 19
- **Styling**: Tailwind CSS
- **State Management**: Zustand + localforage
- **Architecture**: Clean Architecture + SOLID Principles
- **Component Structure**: Atomic Design
- **Font**: Kanit (Google Fonts)
- **Authentication**: JWT + Supabase (Later)

---

## Phase 1: Foundation & Core Entities (Week 1)

### 1.1 Domain Layer Setup ✅
- [x] Base entity structure already exists
- [ ] Create core entities
  - [ ] `User.ts` - ผู้ใช้งาน (id, name, email, avatar, status, etc.)
  - [ ] `Workspace.ts` - พื้นที่ทำงาน (id, name, icon, members, etc.)
  - [ ] `Channel.ts` - ช่องทางสนทนา (id, name, type, members, etc.)
  - [ ] `Message.ts` - ข้อความ (id, content, userId, channelId, timestamp, reactions, etc.)
  - [ ] `Thread.ts` - เธรดตอบกลับ (id, messageId, replies, etc.)
  - [ ] `Reaction.ts` - รีแอคชัน (id, emoji, userId, messageId, etc.)
  - [ ] `DirectMessage.ts` - ข้อความส่วนตัว (id, participants, messages, etc.)

### 1.2 Value Objects
- [ ] `MessageType.ts` - ประเภทข้อความ (text, file, image, code, etc.)
- [ ] `ChannelType.ts` - ประเภทช่อง (public, private, direct)
- [ ] `UserStatus.ts` - สถานะผู้ใช้ (online, away, busy, offline)
- [ ] `MemberRole.ts` - บทบาท (owner, admin, member, guest)

### 1.3 Mock Data Creation
- [ ] Create `src/infrastructure/datasources/mock/` directory
- [ ] `mock-users.ts` - ผู้ใช้ตัวอย่าง 10-15 คน
- [ ] `mock-workspaces.ts` - Workspace ตัวอย่าง 2-3 workspace
- [ ] `mock-channels.ts` - ช่องตัวอย่าง (general, random, development, design, etc.)
- [ ] `mock-messages.ts` - ข้อความตัวอย่างในแต่ละช่อง
- [ ] `mock-threads.ts` - เธรดตอบกลับตัวอย่าง
- [ ] `index.ts` - รวม mock data ทั้งหมด

---

## Phase 2: State Management (Week 1-2)

### 2.1 Zustand Stores
- [ ] Create `src/stores/` directory
- [ ] `authStore.ts` - จัดการ user authentication และ current user
  - State: currentUser, isAuthenticated, loading
  - Actions: login, logout, setUser
- [ ] `workspaceStore.ts` - จัดการ workspace
  - State: workspaces, activeWorkspace, loading
  - Actions: setWorkspaces, setActiveWorkspace, switchWorkspace
- [ ] `channelStore.ts` - จัดการ channels
  - State: channels, activeChannel, loading
  - Actions: setChannels, setActiveChannel, createChannel
- [ ] `messageStore.ts` - จัดการ messages
  - State: messages, loading, hasMore
  - Actions: setMessages, addMessage, deleteMessage, updateMessage, loadMore
- [ ] `sidebarStore.ts` - จัดการ UI state
  - State: isSidebarOpen, activeSection
  - Actions: toggleSidebar, setActiveSection
- [ ] Persistence with localforage for each store

---

## Phase 3: Design System & Atomic Components (Week 2)

### 3.1 Design Tokens ✅
- [x] Create `src/presentation/components/tokens/` directory
- [x] `colors.ts` - Color palette (Slack-inspired with light/dark themes)
- [x] `typography.ts` - Typography system with Kanit font
- [x] `spacing.ts` - Spacing scale (8px base system)
- [x] `shadows.ts` - Shadow system (elevation-based)

### 3.2 Atoms (ส่วนประกอบพื้นฐาน) ✅
- [x] Create `src/presentation/components/atoms/` directory
- [x] `Avatar.tsx` - รูปโปรไฟล์ผู้ใช้ (with status indicator)
- [x] `Badge.tsx` - ป้ายแสดงสถานะ/จำนวน (multiple variants)
- [x] `Button.tsx` - ปุ่มต่างๆ (primary, secondary, ghost, danger, success)
- [x] `Icon.tsx` - SVG icon wrapper
- [x] `Input.tsx` - ช่องกรอกข้อมูล (with label, error, icons)
- [x] `Textarea.tsx` - ช่องกรอกข้อความยาว
- [x] `StatusIndicator.tsx` - จุดแสดงสถานะ online/offline
- [x] `Tooltip.tsx` - แสดงคำอธิบาย (with positioning)
- [x] `Spinner.tsx` - Loading indicator
- [x] `Divider.tsx` - เส้นแบ่ง (with optional label)

### 3.3 Molecules (ส่วนประกอบกลาง) ✅
- [x] Create `src/presentation/components/molecules/` directory
- [x] `UserMenuItem.tsx` - รายการผู้ใช้พร้อม avatar และสถานะ
- [x] `ChannelItem.tsx` - รายการช่องใน sidebar (with unread badges)
- [x] `WorkspaceSelector.tsx` - ตัวเลือก workspace (dropdown)
- [x] `MessageItem.tsx` - ข้อความแต่ละรายการ (with actions, reactions, threads)
- [x] `MessageComposer.tsx` - ช่องพิมพ์ข้อความ (with toolbar, auto-resize)
- [x] `ThreadPreview.tsx` - ตัวอย่างเธรด (with participants)
- [x] `SearchBar.tsx` - ช่องค้นหา (with keyboard shortcuts)
- [x] `DateDivider.tsx` - เส้นแบ่งวันที่ในข้อความ (smart date formatting)
- [x] `ReactionButton.tsx` - ปุ่มรีแอคชัน (with tooltips)

### 3.4 Organisms (ส่วนประกอบใหญ่) ✅
- [x] Create `src/presentation/components/organisms/` directory
- [x] `Sidebar.tsx` - Sidebar ด้านซ้าย
  - Workspace switcher with dropdown
  - Channel list (public/private)
  - Direct messages list
  - Add channel/DM buttons
- [x] `TopNavigation.tsx` - แถบด้านบน
  - Channel/DM name with info button
  - Search bar (responsive)
  - Member count button
  - User profile with avatar
- [x] `MessageList.tsx` - รายการข้อความทั้งหมด
  - Auto-scroll to bottom
  - Date dividers with smart formatting
  - Load more support
  - Empty state
- [x] `ThreadPanel.tsx` - แผงเธรดด้านขาง
  - Parent message display
  - Thread replies
  - Reply composer
  - Close button

---

## Phase 4: Main Pages & Views (Week 3)

### 4.1 Page Routes ✅
- [x] `app/(main)/layout.tsx` - Layout หลักสำหรับแอพ
- [x] `app/(main)/page.tsx` - Redirect to default workspace/channel
- [x] `app/(main)/workspace/[workspaceId]/layout.tsx` - Workspace layout
- [x] `app/(main)/workspace/[workspaceId]/channel/[channelId]/page.tsx` - หน้าช่องสนทนา
- [x] `app/(main)/workspace/[workspaceId]/dm/[userId]/page.tsx` - หน้า Direct Message
- [x] `src/presentation/components/views/ChannelView.tsx` - Main channel view with all components
- [x] `src/presentation/components/views/DMView.tsx` - DM view with mock messages

### 4.2 Presenters
- [ ] `src/presentation/presenters/channel/ChannelPresenter.ts`
- [ ] `src/presentation/presenters/channel/useChannelPresenter.ts`
- [ ] `src/presentation/presenters/dm/DirectMessagePresenter.ts`
- [ ] `src/presentation/presenters/dm/useDirectMessagePresenter.ts`
- [ ] `src/presentation/presenters/workspace/WorkspacePresenter.ts`
- [ ] `src/presentation/presenters/workspace/useWorkspacePresenter.ts`

### 4.3 Views
- [ ] `src/presentation/components/channel/ChannelView.tsx`
- [ ] `src/presentation/components/dm/DirectMessageView.tsx`
- [ ] `src/presentation/components/workspace/WorkspaceView.tsx`
- [ ] `src/presentation/components/threads/ThreadsView.tsx`

---

## Phase 5: Core Features (Week 3-4)

### 5.1 Messaging Features
- [ ] Send text messages
- [ ] Display messages with timestamps
- [ ] Message grouping by user
- [ ] Edit own messages
- [ ] Delete own messages
- [ ] Copy message text
- [ ] Message reactions (emoji)
- [ ] Thread replies
- [ ] Mention users (@username)
- [ ] Rich text formatting (bold, italic, code, links)
- [ ] Message search
- [ ] Infinite scroll for message history

### 5.2 Channel Features
- [ ] Channel list in sidebar
- [ ] Switch between channels
- [ ] Channel info panel
- [ ] Member list
- [ ] Pin messages
- [ ] Channel description
- [ ] Unread message badges
- [ ] Mark as read

### 5.3 Direct Message Features
- [ ] DM list in sidebar
- [ ] Start new DM
- [ ] Multi-person DM (group chat)
- [ ] Unread DM badges
- [ ] Online status indicators

### 5.4 Workspace Features
- [ ] Workspace switcher
- [ ] Switch between workspaces
- [ ] Workspace settings
- [ ] Invite members (mock)

---

## Phase 6: Advanced UI Features (Week 4-5)

### 6.1 Real-time Indicators (Mock)
- [ ] "User is typing..." indicator
- [ ] Online/offline status updates
- [ ] New message notifications
- [ ] Unread message counts
- [ ] Desktop notifications (browser API)

### 6.2 Rich Message Composer
- [ ] Toolbar with formatting options
- [ ] Keyboard shortcuts (Cmd+B for bold, etc.)
- [ ] File upload placeholder
- [ ] Emoji picker integration
- [ ] @ mention autocomplete
- [ ] # channel autocomplete
- [ ] Draft message persistence

### 6.3 Search & Filter
- [ ] Global search modal
- [ ] Search in messages
- [ ] Filter by user
- [ ] Filter by channel
- [ ] Filter by date

### 6.4 Customization
- [ ] Theme switcher (light/dark mode with next-themes)
- [ ] Sidebar width adjustment
- [ ] Notification preferences
- [ ] Display preferences

---

## Phase 7: Polish & UX (Week 5)

### 7.1 Animations & Transitions
- [ ] Smooth page transitions
- [ ] Message entry animations
- [ ] Hover states
- [ ] Loading skeletons
- [ ] Toast notifications

### 7.2 Keyboard Navigation
- [ ] Keyboard shortcuts modal (Cmd+K)
- [ ] Quick switcher (Cmd+K for channels)
- [ ] Navigate with arrow keys
- [ ] Escape to close modals

### 7.3 Responsive Design
- [ ] Mobile sidebar (collapsible)
- [ ] Tablet layout
- [ ] Touch gestures
- [ ] Mobile message composer

### 7.4 Accessibility
- [ ] ARIA labels
- [ ] Keyboard focus indicators
- [ ] Screen reader support
- [ ] High contrast mode

### 7.5 Error States
- [ ] Empty states (no messages, no channels)
- [ ] Loading states
- [ ] Error boundaries
- [ ] Retry mechanisms
- [ ] Offline mode indicator

---

## Phase 8: Testing & Optimization (Week 6)

### 8.1 Testing
- [ ] Unit tests with Jest
- [ ] Component tests with React Testing Library
- [ ] E2E tests (optional)
- [ ] Accessibility testing

### 8.2 Performance
- [ ] Code splitting
- [ ] Lazy loading components
- [ ] Image optimization
- [ ] Virtual scrolling for long message lists
- [ ] Memoization of expensive components

### 8.3 Documentation
- [ ] Update README.md
- [ ] Component documentation
- [ ] Architecture documentation
- [ ] Setup instructions

---

## Phase 9: Future Features (Post MVP)

### 9.1 Backend Integration
- [ ] Replace mock data with Supabase
- [ ] Real-time subscriptions
- [ ] File uploads to storage
- [ ] User authentication
- [ ] Database schema

### 9.2 Advanced Features
- [ ] Video/voice calls
- [ ] Screen sharing
- [ ] File sharing
- [ ] Code snippets with syntax highlighting
- [ ] Slash commands
- [ ] Bot integration
- [ ] Workflow automation
- [ ] Custom emoji
- [ ] Polls
- [ ] Reminders

---

## Design References

### Color Scheme (Slack-inspired)
```css
/* Light Theme */
--primary: #1264a3 (Slack Blue)
--secondary: #611f69 (Slack Purple)
--success: #2d9d78
--danger: #e01e5a
--bg-primary: #ffffff
--bg-secondary: #f8f8f8
--bg-sidebar: #3f0e40
--text-primary: #1d1c1d
--text-secondary: #616061

/* Dark Theme */
--bg-primary: #1a1d21
--bg-secondary: #232529
--bg-sidebar: #1a1d21
--text-primary: #d1d2d3
--text-secondary: #8b8b8b
```

### Component Hierarchy
```
App
├── Sidebar (Organisms)
│   ├── WorkspaceSelector (Molecules)
│   ├── ChannelList (Molecules)
│   │   └── ChannelItem (Molecules)
│   └── DirectMessageList (Molecules)
│       └── UserMenuItem (Molecules)
├── MainContent
│   ├── TopNavigation (Organisms)
│   │   ├── SearchBar (Molecules)
│   │   └── UserMenu (Molecules)
│   ├── MessageList (Organisms)
│   │   ├── DateDivider (Molecules)
│   │   └── MessageItem (Molecules)
│   │       ├── Avatar (Atoms)
│   │       ├── ReactionButton (Molecules)
│   │       └── ThreadPreview (Molecules)
│   └── MessageComposer (Molecules)
│       ├── Input (Atoms)
│       ├── EmojiPicker (Molecules)
│       └── Button (Atoms)
└── ThreadPanel (Organisms)
    └── MessageList (Organisms)
```

---

## Current Progress

### Completed ✅
- [x] Project setup with Next.js 15
- [x] Clean Architecture foundation
- [x] Base entity structure
- [x] Landing page
- [x] **Phase 1: Foundation & Core Entities** ✨
  - [x] All domain entities (User, Workspace, Channel, Message, Thread, Reaction, DirectMessage)
  - [x] Value objects (MessageType, ChannelType, UserStatus, MemberRole)
  - [x] Comprehensive mock data (15 users, 3 workspaces, 9 channels, 30+ messages)
  - [x] Zustand stores with localforage persistence (auth, workspace, channel, message, UI)
- [x] **Phase 2: Design System & Components** ✨
  - [x] Design tokens (colors, typography, spacing, shadows - Slack-inspired)
  - [x] 10 atomic components (Avatar, Button, Input, Textarea, Badge, StatusIndicator, Spinner, Divider, Tooltip, Icon)
  - [x] 9 molecule components (UserMenuItem, ChannelItem, MessageItem, MessageComposer, SearchBar, DateDivider, ReactionButton, ThreadPreview, WorkspaceSelector)
  - [x] 4 organism components (Sidebar, TopNavigation, MessageList, ThreadPanel)
  - [x] Utility functions (cn for class merging)
- [x] **Phase 3: Main Application** ✨
  - [x] Complete channel page with full Slack layout
  - [x] Kanit font integration (Thai + Latin support)
  - [x] Connected all Zustand stores to UI
  - [x] Working message list with date dividers
  - [x] Thread panel with replies
  - [x] Channel/workspace switching
  - [x] Mock data fully integrated

### In Progress 🚧
- [ ] Phase 4: Additional Features & Polish

### Next Steps 📋
1. ~~Create design tokens~~ ✅
2. ~~Build atomic components~~ ✅  
3. ~~Build molecule components~~ ✅
4. ~~Build organism components~~ ✅
5. ~~Create main channel page with full Slack UI layout~~ ✅
6. ~~Add Kanit font and finalize styling~~ ✅
7. ~~Connect Zustand stores to UI components~~ ✅
8. **Ready to run!** Test the app with `npm run dev` and visit `/workspace/ws-1/channel/ch-1`

---

## Notes

- เริ่มจาก UI และ Mock Data ก่อน ไม่ต้องเชื่อมต่อ Backend ในระยะแรก
- ใช้ Clean Architecture pattern ตาม `CREATE_PAGE_PATTERN.md`
- ใช้ Atomic Design สำหรับ components
- ทำให้ responsive และ accessible ตั้งแต่แรก
- เน้น UX ที่ดี คล้าย Slack
- ใช้ Kanit font สำหรับ UI ที่สวยงาม
- พร้อม migrate ไป real-time backend ในอนาคต

---

## Useful Commands

```bash
# Development
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Supabase (when ready)
npm run supabase-start
npm run supabase-generate
```
