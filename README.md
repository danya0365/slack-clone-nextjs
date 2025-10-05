# 💬 Slack Clone - Real-time Collaboration Platform

> **Production-ready** Slack clone built with modern technologies and best practices

แอปพลิเคชันแชทแบบ enterprise-grade ที่สร้างด้วย **Next.js 15**, **TypeScript**, **Supabase Realtime**, และ **Clean Architecture** พร้อมฟีเจอร์ครบครันสำหรับการทำงานร่วมกันแบบ real-time

[![Progress](https://img.shields.io/badge/Progress-94%25-brightgreen)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)]()
[![Next.js](https://img.shields.io/badge/Next.js-15-black)]()
[![Supabase](https://img.shields.io/badge/Supabase-Realtime-green)]()

---

## ✨ Core Features

### 💬 **Messaging**
- ✅ Real-time messaging with **Supabase Realtime**
- ✅ Edit & Delete messages
- ✅ Message reactions (Emoji picker)
- ✅ Typing indicators
- ✅ Message search (Global search with ⌘K)

### 🎨 **UI/UX**
- ✅ **Dark Mode** (Light / Dark / System)
- ✅ **Mobile Responsive Design**
- ✅ Theme persistence (localStorage)
- ✅ Smooth transitions
- ✅ Beautiful color palette

### 📎 **File Management**
- ✅ File uploads (Images, Documents, Archives)
- ✅ Drag & drop support
- ✅ Multiple file uploads
- ✅ Automatic thumbnail generation
- ✅ File size & type validation (10MB max)
- ✅ **Supabase Storage** integration

### 🔍 **Search**
- ✅ Global search (Messages, Channels, Users)
- ✅ Advanced filters (Date, Sender, Channel)
- ✅ Relevance scoring algorithm
- ✅ Keyboard shortcut support (⌘K / Ctrl+K)

### 💌 **Direct Messages**
- ✅ One-on-one conversations
- ✅ Start new DM with user search
- ✅ Real-time conversation updates

### 📢 **Channels**
- ✅ Public & Private channels
- ✅ Channel creation & management
- ✅ Real-time channel updates
- ✅ Member management

### 🏢 **Workspaces**
- ✅ Multi-workspace support
- ✅ Workspace switching
- ✅ User invitations

### 🟢 **Presence & Activity**
- ✅ Online/Offline status
- ✅ Real-time presence tracking
- ✅ Typing indicators

### 🔐 **Authentication & Security**
- ✅ Email/Password authentication
- ✅ Session management
- ✅ Row-Level Security (RLS)
- ✅ Protected routes

## 🏗️ Architecture

โปรเจคนี้ใช้ **Clean Architecture** แบ่งเป็น 3 layers:

```
src/
├── domain/              # Domain Layer
│   ├── entities/        # Business entities
│   └── repositories/    # Repository interfaces
├── infrastructure/      # Infrastructure Layer
│   ├── api/            # API services
│   ├── services/       # External services (Auth, Socket)
│   └── supabase/       # Supabase client
└── presentation/        # Presentation Layer
    ├── components/      # UI components (Atomic Design)
    │   ├── atoms/      # Basic components
    │   ├── molecules/  # Composite components
    │   ├── organisms/  # Complex components
    │   └── templates/  # Page templates
    └── presenters/      # View models and business logic
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm หรือ yarn
- Supabase account (สำหรับ authentication)
- Socket.io server (สำหรับ real-time messaging)

### Installation

1. **Clone repository**
```bash
git clone <repository-url>
cd slack-nextjs
```

2. **ติดตั้ง dependencies**
```bash
npm install
```

3. **ตั้งค่า Environment Variables**

สร้างไฟล์ `.env.local` และเพิ่ม:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# API & Socket.io (Optional - ใช้สำหรับ production)
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

4. **รัน development server**
```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## 🎨 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript 5.0** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation
- **date-fns** - Modern date utilities
- **Lucide React** - Beautiful icons
- **clsx** - Conditional class names

### Backend & Services
- **Supabase** - Full backend solution
  - Authentication (Email/Password)
  - PostgreSQL Database
  - Realtime subscriptions
  - Storage (File uploads)
  - Row Level Security (RLS)
- **Axios** - HTTP client
- **localforage** - Client-side storage with IndexedDB

### Code Quality & Architecture
- **Clean Architecture** - Domain-driven design
- **Atomic Design** - Component organization
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Repository Pattern** - Data access abstraction

## 📁 Project Structure

```
slack-nextjs/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   │   ├── login/
│   │   └── signup/
│   ├── (landing)/         # Landing page
│   └── (workspace)/       # Workspace pages
├── src/
│   ├── domain/            # Business logic
│   ├── infrastructure/    # External integrations
│   ├── presentation/      # UI components
│   └── store/            # State management
├── public/                # Static assets
└── prompt/               # Development prompts
```

## 🔑 Key Features Explained

### Real-time Messaging
ใช้ Socket.io เพื่อ:
- ส่งและรับข้อความแบบ real-time
- แสดง typing indicators
- อัพเดตสถานะผู้ใช้
- Notifications

### State Management
ใช้ Zustand พร้อม persistence:
- เก็บข้อมูล user, workspace, channels
- Persist state ด้วย localforage
- Type-safe state management

### Authentication
ใช้ Supabase Auth:
- Email/Password authentication
- Session management
- Protected routes

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev              # Start development server (port 3000)

# Building
npm run build           # Build for production
npm start              # Start production server

# Code Quality
npm run lint           # Run ESLint
npm run type-check     # TypeScript type checking

# Database (Supabase)
npm run supabase-start  # Start local Supabase
npm run supabase-migrate # Run migrations
npm run supabase-reset  # Reset database
```

### Database Migrations

```bash
# Run all migrations
npm run supabase-migrate

# Or using Supabase CLI directly
supabase db reset
```

**Migrations include:**
1. Profiles table
2. Workspaces table
3. Channels table
4. Messages table
5. Conversations table
6. Storage bucket setup
7. Storage policies
8. File attachments table

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | ✅ |
| `NEXT_PUBLIC_API_URL` | Backend API URL | ❌ |
| `NEXT_PUBLIC_SOCKET_URL` | Socket.io server URL | ❌ |

## 🎯 Roadmap

### ✅ Completed (90%)
- [x] Authentication system (Supabase Auth)
- [x] Workspace management
- [x] Channel creation & management
- [x] Real-time messaging (Supabase Realtime)
- [x] Direct messages
- [x] File uploads (Supabase Storage)
- [x] Edit/Delete messages
- [x] Message reactions (Emoji)
- [x] Search functionality (Global search)
- [x] Typing indicators
- [x] User presence
- [x] Start new DM

### 🚧 In Progress (10%)
- [ ] Mobile responsive design
- [ ] Dark mode
- [ ] Thread replies
- [ ] Notifications (Browser API)
- [ ] User profile settings
- [ ] Channel management (advanced)

### 📋 Planned
- [ ] Video/Voice calls
- [ ] Workspace management (advanced)
- [ ] Email verification
- [ ] Internationalization (i18n)
- [ ] Analytics
- [ ] A/B testing

## 🤝 Contributing

Pull requests are welcome! สำหรับการเปลี่ยนแปลงใหญ่ กรุณาเปิด issue เพื่อหารือก่อน

## 📄 License

MIT License

## 👨‍💻 Author

**Marosdee Uma**

---

สร้างด้วย ❤️ โดยใช้ Next.js และ TypeScript
