# 🗄️ Storage Setup Guide

คู่มือการตั้งค่า Supabase Storage สำหรับระบบอัพโหลดไฟล์

---

## 📋 Overview

โปรเจคนี้ใช้ **Supabase Storage** สำหรับเก็บไฟล์ที่ผู้ใช้อัพโหลด โดยมี migrations ที่จะสร้าง:
1. Storage bucket ชื่อ `uploads`
2. Storage policies สำหรับจัดการสิทธิ์
3. ตาราง `file_attachments` สำหรับเก็บ metadata

---

## 🚀 Quick Start

### วิธีที่ 1: ใช้ Supabase CLI (แนะนำ)

```bash
# 1. เริ่ม Supabase local development
npm run supabase-start

# 2. รัน migrations
npm run supabase-migrate

# หรือใช้คำสั่ง supabase โดยตรง
supabase db reset
```

### วิธีที่ 2: รันใน Supabase Dashboard

1. ไปที่ **Supabase Dashboard** > **SQL Editor**
2. รันไฟล์ migrations ตามลำดับ:
   - `20250103000006_create_storage_bucket.sql`
   - `20250103000007_create_storage_policies.sql`
   - `20250103000008_create_file_attachments.sql`

---

## 📁 Migrations Overview

### 1. Create Storage Bucket (20250103000006)

สร้าง bucket ชื่อ `uploads` พร้อมการตั้งค่า:
- **Public Access:** ✅ เปิดให้เข้าถึงได้
- **Max File Size:** 10MB (10,485,760 bytes)
- **Allowed Types:** รองรับ 18+ file types

**Supported File Types:**
```
Images: JPEG, PNG, GIF, WebP, SVG
Documents: PDF, Word, Excel, PowerPoint
Text: TXT, CSV, Markdown
Archives: ZIP, RAR
Others: JSON
```

### 2. Create Storage Policies (20250103000007)

กำหนด RLS policies สำหรับ storage:

**Policies:**
- ✅ **Upload:** Authenticated users สามารถอัพโหลดได้
- ✅ **Read:** Public access (ทุกคนอ่านได้)
- ✅ **Update:** เฉพาะเจ้าของไฟล์
- ✅ **Delete:** เฉพาะเจ้าของไฟล์

**Indexes:**
- `bucket_id` - เร็วขึ้นเมื่อค้นหาตาม bucket
- `owner` - เร็วขึ้นเมื่อค้นหาไฟล์ของผู้ใช้
- `created_at` - เร็วขึ้นเมื่อเรียงตามวันที่

### 3. Create File Attachments Table (20250103000008)

สร้างตาราง `file_attachments` เพื่อเก็บ metadata:

**Columns:**
```sql
id              UUID PRIMARY KEY
message_id      UUID (FK -> messages)
file_name       TEXT
file_url        TEXT
file_type       TEXT
file_size       BIGINT
mime_type       TEXT
thumbnail_url   TEXT (nullable)
storage_path    TEXT
uploaded_by     UUID (FK -> profiles)
workspace_id    UUID (nullable)
channel_id      UUID (nullable)
conversation_id UUID (nullable)
created_at      TIMESTAMPTZ
updated_at      TIMESTAMPTZ
```

**RLS Policies:**
- ✅ Users ดูไฟล์ในช่องที่เป็นสมาชิกได้
- ✅ Users อัพโหลดไฟล์ในช่องที่เป็นสมาชิกได้
- ✅ Users ลบไฟล์ของตัวเองได้

**Utility Functions:**
- `get_user_storage_usage(user_id)` - ดู storage ที่ใช้ไป
- `get_workspace_storage_usage(workspace_id)` - ดู storage ของ workspace

---

## 🔧 Configuration

### Environment Variables

ตรวจสอบว่ามี env variables เหล่านี้ใน `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Storage Configuration

ค่าเริ่มต้นของ storage:

```typescript
{
  bucket: "uploads",
  path: "files",
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [...], // 18+ types
  generateThumbnail: true
}
```

---

## ✅ Verification

### ตรวจสอบว่า migrations รันสำเร็จ:

```sql
-- 1. ตรวจสอบ bucket
SELECT * FROM storage.buckets WHERE name = 'uploads';

-- 2. ตรวจสอบ policies
SELECT * FROM pg_policies 
WHERE schemaname = 'storage' AND tablename = 'objects';

-- 3. ตรวจสอบตาราง file_attachments
SELECT * FROM file_attachments LIMIT 1;

-- 4. ทดสอบ storage functions
SELECT get_user_storage_usage(auth.uid());
```

### ทดสอบการอัพโหลด:

```typescript
// ใน browser console หรือ test file
import { fileStorageService } from "@/src/infrastructure/services/FileStorageService";

const file = new File(["test"], "test.txt", { type: "text/plain" });
const metadata = await fileStorageService.uploadFile(file);
console.log("Upload success:", metadata);
```

---

## 🔐 Security

### Storage Policies

**Default Security:**
- ✅ เฉพาะ authenticated users อัพโหลดได้
- ✅ Public read access (ทุกคนดูได้)
- ✅ เฉพาะเจ้าของลบ/แก้ไขได้

**Custom Security (Optional):**

ถ้าต้องการจำกัดการเข้าถึงเฉพาะสมาชิก workspace:

```sql
-- แก้ไข policy สำหรับ SELECT
CREATE POLICY "Workspace members only"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'uploads' AND
  -- Add workspace membership check here
  EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_members.workspace_id = 'extracted_from_path'
    AND workspace_members.user_id = auth.uid()
  )
);
```

---

## 📊 Storage Limits

### Default Limits:
- **Max File Size:** 10MB per file
- **Bucket Size:** ไม่จำกัด (ตาม Supabase plan)
- **Concurrent Uploads:** ไม่จำกัด

### Increase Limits:

**1. เพิ่มขนาดไฟล์:**

```sql
UPDATE storage.buckets
SET file_size_limit = 52428800 -- 50MB
WHERE id = 'uploads';
```

**2. เพิ่ม allowed types:**

```sql
UPDATE storage.buckets
SET allowed_mime_types = array_append(allowed_mime_types, 'video/mp4')
WHERE id = 'uploads';
```

---

## 🗑️ Cleanup

### ลบไฟล์เก่า:

```sql
-- ลบไฟล์ที่เก่ากว่า 30 วัน
DELETE FROM file_attachments
WHERE created_at < NOW() - INTERVAL '30 days';

-- ลบไฟล์ที่ message ถูกลบแล้ว (auto cascade)
DELETE FROM messages WHERE is_deleted = true;
```

### ลบ orphaned files:

```sql
-- หาไฟล์ที่ไม่มี record ในตาราง
SELECT * FROM storage.objects
WHERE bucket_id = 'uploads'
AND name NOT IN (
  SELECT storage_path FROM file_attachments
);
```

---

## 🔄 Migration Rollback

ถ้าต้องการย้อนกลับ migrations:

```sql
-- Rollback file_attachments
DROP TABLE IF EXISTS file_attachments CASCADE;
DROP FUNCTION IF EXISTS get_user_storage_usage(UUID);
DROP FUNCTION IF EXISTS get_workspace_storage_usage(UUID);

-- Rollback storage policies
DROP POLICY IF EXISTS "Allow authenticated users to upload files" ON storage.objects;
DROP POLICY IF EXISTS "Allow public read access to uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow users to update own files" ON storage.objects;
DROP POLICY IF EXISTS "Allow users to delete own files" ON storage.objects;

-- Rollback bucket
DELETE FROM storage.buckets WHERE id = 'uploads';
```

---

## 📚 Related Documentation

- [FILE_UPLOAD_FEATURE.md](./FILE_UPLOAD_FEATURE.md) - ระบบอัพโหลดไฟล์
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - คู่มือติดตั้งโปรเจค
- [README.md](./README.md) - ภาพรวมโปรเจค

---

## 🆘 Troubleshooting

### ปัญหาที่พบบ่อย:

**1. อัพโหลดไม่ได้:**
```
Error: new row violates row-level security policy
```
**แก้:** ตรวจสอบว่าล็อกอินแล้ว และมี policy ที่ถูกต้อง

**2. อ่านไฟล์ไม่ได้:**
```
Error: The resource you are looking for could not be found
```
**แก้:** ตรวจสอบว่า bucket เป็น public

**3. ไฟล์ใหญ่เกินไป:**
```
Error: Payload too large
```
**แก้:** เพิ่ม `file_size_limit` ใน bucket settings

---

## ✅ Checklist

- [ ] รัน migrations ทั้ง 3 ไฟล์
- [ ] ตรวจสอบว่า bucket `uploads` ถูกสร้างแล้ว
- [ ] ตรวจสอบ storage policies
- [ ] ตรวจสอบตาราง `file_attachments`
- [ ] ทดสอบอัพโหลดไฟล์
- [ ] ทดสอบลบไฟล์
- [ ] ตั้งค่า environment variables
- [ ] อ่าน FILE_UPLOAD_FEATURE.md

---

**Last Updated:** 2025-10-03  
**Status:** ✅ Ready for Production
