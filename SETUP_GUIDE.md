# Setup Guide - Slack Clone

## 📋 Prerequisites

- Node.js 18 หรือสูงกว่า
- npm หรือ yarn
- Git
- บัญชี Supabase (ฟรี)

## 🚀 Quick Start

### 1. Clone และติดตั้ง

```bash
# Clone repository
git clone <your-repo-url>
cd slack-nextjs

# ติดตั้ง dependencies
npm install
```

### 2. ตั้งค่า Supabase

#### 2.1 สร้างโปรเจค Supabase
1. ไปที่ [supabase.com](https://supabase.com)
2. สร้างบัญชีใหม่หรือ Login
3. คลิก "New Project"
4. กรอกข้อมูลโปรเจค

#### 2.2 เก็บ API Keys
1. ไปที่ Project Settings > API
2. คัดลอก:
   - `Project URL` 
   - `anon public` key

#### 2.3 รัน Database Migrations

เรามี migrations พร้อมใช้งานแล้ว! ใช้ Supabase CLI:

```bash
# ติดตั้ง Supabase CLI (ถ้ายังไม่มี)
npm install -g supabase

# เริ่ม local Supabase
npm run supabase-start

# รัน migrations ทั้งหมด
npm run supabase-migrate

# หรือใช้คำสั่งนี้
supabase db reset
```

**Migrations ที่จะรัน:**
1. `20250103000001_create_profiles.sql` - ตาราง profiles
2. `20250103000002_create_workspaces.sql` - ตาราง workspaces
3. `20250103000003_create_channels.sql` - ตาราง channels
4. `20250103000004_create_messages.sql` - ตาราง messages
5. `20250103000005_create_conversations.sql` - ตาราง conversations
6. `20250103000006_create_storage_bucket.sql` - Storage bucket
7. `20250103000007_create_storage_policies.sql` - Storage policies
8. `20250103000008_create_file_attachments.sql` - ตาราง file attachments

**หรือรันใน Supabase Dashboard:**
1. ไปที่ **SQL Editor**
2. Copy-paste migrations จากโฟลเดอร์ `supabase/migrations/`
3. รันทีละไฟล์ตามลำดับ

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local` ในโฟลเดอร์ root:

```env
# Supabase (Required)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# API URL (Optional - สำหรับ production)
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Socket.io URL (Optional - ถ้ามี socket server)
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### 4. รัน Development Server

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## 🧪 Testing the App

### 1. สร้างบัญชีใหม่
1. คลิก "สมัครสมาชิก"
2. กรอก Display Name, Email, Password
3. คลิก "สมัครสมาชิก"

### 2. ทดสอบฟีเจอร์
- ✅ Login/Logout
- ✅ สร้าง Workspace
- ✅ เข้า Channel
- ✅ ส่งข้อความ (ใช้ mock data ถ้ายังไม่มี backend)

## 🔧 Optional Setup

### Socket.io Server (สำหรับ Real-time)

ถ้าต้องการ real-time messaging จริงๆ ต้องมี Socket.io server:

```bash
# ในโฟลเดอร์แยก
mkdir slack-socket-server
cd slack-socket-server
npm init -y
npm install socket.io express cors
```

สร้างไฟล์ `server.js`:

```javascript
const express = require('express');
const { Server } = require('socket.io');
const http = require('http');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join_channel', ({ channelId }) => {
    socket.join(channelId);
  });
  
  socket.on('send_message', (message) => {
    io.to(message.channelId).emit('new_message', message);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(3001, () => {
  console.log('Socket.io server running on port 3001');
});
```

รัน server:
```bash
node server.js
```

## 🐛 Troubleshooting

### ปัญหา: Supabase connection error
**แก้ไข:** ตรวจสอบ URL และ API key ใน `.env.local`

### ปัญหา: Socket connection failed
**แก้ไข:** ตรวจสอบว่า Socket server รันอยู่ที่ port 3001

### ปัญหา: Build error
**แก้ไข:** ลบ node_modules และติดตั้งใหม่
```bash
rm -rf node_modules
npm install
```

## 📁 Storage Setup

สำหรับระบบอัพโหลดไฟล์:

```bash
# Migrations จะสร้างให้อัตโนมัติ
# แต่ถ้าต้องการดูรายละเอียด อ่านที่:
```

📖 **อ่านเพิ่มเติม:** [STORAGE_SETUP.md](./STORAGE_SETUP.md)

**ตรวจสอบว่า Storage พร้อมใช้:**
```sql
-- ตรวจสอบ bucket
SELECT * FROM storage.buckets WHERE name = 'uploads';

-- ตรวจสอบ policies
SELECT * FROM pg_policies 
WHERE schemaname = 'storage' AND tablename = 'objects';
```

## 📚 Next Steps

1. ✅ รัน Supabase migrations
2. ✅ ตรวจสอบ Storage bucket
3. ⏳ ตั้งค่า Socket.io server (optional)
4. ⏳ Deploy to Vercel

## 📖 Documentation

- [README.md](./README.md) - ภาพรวมโปรเจค
- [ARCHITECTURE.md](./ARCHITECTURE.md) - สถาปัตยกรรม
- [STORAGE_SETUP.md](./STORAGE_SETUP.md) - ตั้งค่า Storage
- [FILE_UPLOAD_FEATURE.md](./FILE_UPLOAD_FEATURE.md) - ระบบอัพโหลดไฟล์
- [SEARCH_FEATURE.md](./SEARCH_FEATURE.md) - ระบบค้นหา
- [CHECKLIST.md](./CHECKLIST.md) - รายการฟีเจอร์ทั้งหมด

## 🆘 Need Help?

- ดู Supabase docs: [supabase.com/docs](https://supabase.com/docs)
- ดู Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
