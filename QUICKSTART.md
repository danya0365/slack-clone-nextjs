# ⚡ Quick Start - Slack Clone

## เริ่มต้นใช้งานใน 5 นาที

### 1️⃣ ติดตั้ง Dependencies
```bash
npm install
```

### 2️⃣ ตั้งค่า Supabase (จำเป็น)

สร้างไฟล์ `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

ถ้ายังไม่มีบัญชี Supabase:
1. ไปที่ [supabase.com](https://supabase.com)
2. สร้างโปรเจคใหม่
3. คัดลอก URL และ anon key

### 3️⃣ รัน Development Server
```bash
npm run dev
```

### 4️⃣ เปิดเบราว์เซอร์
```
http://localhost:3000
```

## 🎯 ทดสอบฟีเจอร์

### ✅ สมัครสมาชิก
1. คลิก "เริ่มใช้งานฟรี" หรือไปที่ `/signup`
2. กรอกข้อมูล
3. สมัครสมาชิก

### ✅ Login
1. ไปที่ `/login`
2. ใช้ email/password ที่สมัคร
3. เข้าสู่ระบบ

### ✅ ส่งข้อความ
1. เลือก channel จาก sidebar
2. พิมพ์ข้อความ
3. กด Enter หรือคลิกปุ่มส่ง

## 🔧 Optional: Socket.io Server

สำหรับ real-time messaging:

```bash
# ติดตั้ง socket.io server
npm install -g socket.io express cors

# สร้างไฟล์ server.js
node server.js
```

เพิ่มใน `.env.local`:
```env
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

## 📚 เอกสารเพิ่มเติม

- [README.md](./README.md) - รายละเอียดโปรเจค
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - คู่มือติดตั้งแบบละเอียด
- [ARCHITECTURE.md](./ARCHITECTURE.md) - โครงสร้างโปรเจค

## ❓ ปัญหาที่พบบ่อย

**Q: รันไม่ได้**
```bash
rm -rf node_modules
npm install
```

**Q: Supabase error**
- ตรวจสอบ URL และ API key
- ตรวจสอบว่า `.env.local` อยู่ใน root folder

**Q: ส่งข้อความไม่ได้**
- ตรวจสอบว่า login แล้ว
- เลือก channel ก่อน
- ดูใน console มี error ไหม

## 🚀 พร้อมแล้ว!

เริ่มสร้าง Slack clone ของคุณได้เลย!
