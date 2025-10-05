# 📎 File Upload Feature Documentation

**สถานะ:** ✅ เสร็จสมบูรณ์  
**เวอร์ชัน:** 1.0  
**วันที่:** 2025-10-03

---

## 📋 Overview

ระบบอัพโหลดไฟล์แบบครบวงจรสำหรับ Slack Clone โดยใช้ **Supabase Storage** พร้อมฟีเจอร์ drag & drop, progress indicator, file preview, และ thumbnail generation

---

## ✨ Features

### 🎯 Core Features
- ✅ **File Upload** - อัพโหลดไฟล์ได้หลายประเภท (images, documents, archives)
- ✅ **Multiple Files** - อัพโหลดได้พร้อมกันหลายไฟล์
- ✅ **Drag & Drop** - ลากไฟล์มาวางเพื่ออัพโหลด
- ✅ **Progress Indicator** - แสดงความคืบหน้าการอัพโหลด
- ✅ **File Validation** - ตรวจสอบขนาดและประเภทไฟล์
- ✅ **Thumbnail Generation** - สร้าง thumbnail อัตโนมัติสำหรับรูปภาพ

### 🎨 UI Features
- ✅ **File Upload Button** - ปุ่มแนบไฟล์ใน MessageInput
- ✅ **File Preview** - แสดง preview ก่อนส่ง
- ✅ **Progress Bar** - แสดงความคืบหน้าแบบ real-time
- ✅ **File Icons** - ไอคอนเหมาะสมตามประเภทไฟล์
- ✅ **Remove File** - ลบไฟล์ก่อนส่ง
- ✅ **Retry Failed Upload** - ลองอัพโหลดใหม่กรณีล้มเหลว

### 🔧 Advanced Features
- ✅ **Supabase Storage Integration** - เชื่อมต่อกับ Supabase Storage
- ✅ **File Type Detection** - ตรวจสอบประเภทไฟล์อัตโนมัติ
- ✅ **File Size Formatting** - แสดงขนาดไฟล์ที่อ่านง่าย
- ✅ **Download Files** - ดาวน์โหลดไฟล์แนบ
- ✅ **Image Compression** - บีบอัดรูปภาพเป็น thumbnail

---

## 🏗️ Architecture

### Domain Layer
```
src/domain/entities/File.ts
├── FileUpload interface
├── UploadStatus enum
├── FileMetadata interface
├── UploadOptions interface
├── DEFAULT_UPLOAD_OPTIONS
├── FILE_UPLOAD_ERRORS
└── Utility functions (getFileIcon, formatFileSize, etc.)
```

### Infrastructure Layer
```
src/infrastructure/services/FileStorageService.ts
├── uploadFile() - อัพโหลดไฟล์เดียว
├── uploadFiles() - อัพโหลดหลายไฟล์
├── deleteFile() - ลบไฟล์
├── generateThumbnail() - สร้าง thumbnail
├── getDownloadUrl() - ดึง URL สำหรับดาวน์โหลด
└── listFiles() - แสดงรายการไฟล์
```

### Presentation Layer

**Hooks:**
```
src/presentation/hooks/useFileUpload.ts
├── uploadFile() - อัพโหลดไฟล์เดียว
├── uploadFiles() - อัพโหลดหลายไฟล์
├── clearUpload() - ลบการอัพโหลด
├── clearAll() - ล้างทั้งหมด
├── getUpload() - ดึงข้อมูลการอัพโหลด
└── retryUpload() - ลองอัพโหลดใหม่
```

**Components:**
```
src/presentation/components/
├── molecules/
│   ├── FileUploadButton.tsx - ปุ่มอัพโหลด
│   ├── FilePreviewItem.tsx - แสดง preview ไฟล์
│   └── MessageAttachment.tsx - แสดงไฟล์แนบในข้อความ
└── organisms/
    ├── FileUploadZone.tsx - Drag & drop zone
    └── MessageInput.tsx - รวม file upload
```

---

## 🚀 Usage

### Basic Usage - Upload Button

```tsx
import { FileUploadButton } from "@/src/presentation/components/molecules/FileUploadButton";

function MyComponent() {
  const handleFileSelect = async (files: File[]) => {
    console.log("Selected files:", files);
    // Handle file upload
  };
  
  return (
    <FileUploadButton
      onFileSelect={handleFileSelect}
      multiple={true}
      accept="image/*"
    />
  );
}
```

### Using the Hook

```tsx
import { useFileUpload } from "@/src/presentation/hooks/useFileUpload";

function MyComponent() {
  const { 
    uploads, 
    isUploading, 
    uploadFile 
  } = useFileUpload();
  
  const handleUpload = async (file: File) => {
    const metadata = await uploadFile(file);
    if (metadata) {
      console.log("Uploaded:", metadata.url);
    }
  };
  
  return (
    <div>
      {uploads.map(upload => (
        <div key={upload.id}>
          {upload.file.name} - {upload.progress}%
        </div>
      ))}
    </div>
  );
}
```

### Drag & Drop Zone

```tsx
import { FileUploadZone } from "@/src/presentation/components/organisms/FileUploadZone";

function MyComponent() {
  const handleFilesSelected = (files: File[]) => {
    console.log("Dropped files:", files);
  };
  
  return (
    <FileUploadZone
      onFilesSelected={handleFilesSelected}
      accept="image/*,application/pdf"
      maxFiles={5}
    />
  );
}
```

### Display File Attachments

```tsx
import { MessageAttachmentsList } from "@/src/presentation/components/molecules/MessageAttachment";

function MessageComponent({ message }) {
  return (
    <div>
      <p>{message.content}</p>
      <MessageAttachmentsList attachments={message.attachments} />
    </div>
  );
}
```

---

## 📊 File Upload Configuration

### Default Settings

```typescript
const DEFAULT_UPLOAD_OPTIONS = {
  bucket: "uploads",
  path: "files",
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    // Images
    "image/jpeg", "image/png", "image/gif", "image/webp",
    // Documents
    "application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    // Text
    "text/plain", "text/csv",
    // Archives
    "application/zip",
    // Others
    "application/json",
  ],
  generateThumbnail: true,
};
```

### Supported File Types

**Images:**
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)
- SVG (.svg)

**Documents:**
- PDF (.pdf)
- Word (.doc, .docx)
- Excel (.xls, .xlsx)
- PowerPoint (.ppt, .pptx)

**Text:**
- Plain Text (.txt)
- CSV (.csv)
- Markdown (.md)

**Archives:**
- ZIP (.zip)
- RAR (.rar)

**Others:**
- JSON (.json)

---

## 🎨 UI Components

### FileUploadButton

**Props:**
- `onFileSelect: (files: File[]) => void` - Callback เมื่อเลือกไฟล์
- `accept?: string` - ประเภทไฟล์ที่รับ (MIME type)
- `multiple?: boolean` - อนุญาตหลายไฟล์
- `disabled?: boolean` - ปิดการใช้งาน
- `variant?: "default" | "image"` - รูปแบบปุ่ม

### FilePreviewItem

**Props:**
- `upload: FileUpload` - ข้อมูลการอัพโหลด
- `onRemove?: () => void` - Callback เมื่อลบไฟล์
- `onRetry?: () => void` - Callback เมื่อลองใหม่
- `showProgress?: boolean` - แสดง progress bar

### FileUploadZone

**Props:**
- `onFilesSelected: (files: File[]) => void` - Callback เมื่อเลือกไฟล์
- `accept?: string` - ประเภทไฟล์ที่รับ
- `maxFiles?: number` - จำนวนไฟล์สูงสุด
- `disabled?: boolean` - ปิดการใช้งาน

### MessageAttachment

**Props:**
- `attachment: MessageAttachment` - ข้อมูลไฟล์แนบ

---

## 🔧 Supabase Storage Setup

### 1. Create Storage Bucket

```sql
-- สร้าง bucket ชื่อ "uploads"
INSERT INTO storage.buckets (id, name, public)
VALUES ('uploads', 'uploads', true);
```

### 2. Set Storage Policies

```sql
-- Allow authenticated users to upload
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'uploads');

-- Allow public read access
CREATE POLICY "Allow public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'uploads');

-- Allow users to delete their own files
CREATE POLICY "Allow users to delete own files"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'uploads' AND auth.uid() = owner);
```

### 3. Configure File Size Limits

ใน Supabase Dashboard:
1. ไปที่ **Storage** > **uploads**
2. ตั้งค่า **Maximum file size** = 10MB (หรือตามต้องการ)
3. บันทึกการตั้งค่า

---

## 📝 Type Definitions

```typescript
export interface FileUpload {
  file: File;
  progress: number;
  status: UploadStatus;
  error?: string;
  url?: string;
  id?: string;
}

export enum UploadStatus {
  PENDING = "pending",
  UPLOADING = "uploading",
  COMPLETED = "completed",
  FAILED = "failed",
}

export interface FileMetadata {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  mimeType: string;
  url: string;
  thumbnailUrl?: string;
  uploadedBy: string;
  uploadedAt: Date;
  workspaceId?: string;
  channelId?: string;
  conversationId?: string;
}

export interface UploadOptions {
  bucket?: string;
  path?: string;
  maxFileSize?: number;
  allowedTypes?: string[];
  generateThumbnail?: boolean;
}
```

---

## 🎯 Upload Flow

### 1. File Selection
```
User clicks FileUploadButton
  → Opens file picker
  → User selects file(s)
  → onFileSelect callback triggered
```

### 2. Validation
```
Check file size
  → If > maxFileSize → Error
Check file type
  → If not in allowedTypes → Error
  → If valid → Proceed
```

### 3. Upload Process
```
Set status = UPLOADING
  → Generate unique filename
  → Upload to Supabase Storage
  → Update progress (0-100%)
  → Generate thumbnail (if image)
  → Get public URL
  → Set status = COMPLETED
```

### 4. Display
```
Show FilePreviewItem
  → Display thumbnail/icon
  → Show file name & size
  → Show progress bar
  → Show remove button
```

---

## 🧪 Testing

### Test File Upload

```typescript
test("should upload file successfully", async () => {
  const file = new File(["hello"], "test.txt", { type: "text/plain" });
  const metadata = await fileStorageService.uploadFile(file);
  
  expect(metadata.fileName).toBe("test.txt");
  expect(metadata.url).toBeTruthy();
});
```

### Test File Validation

```typescript
test("should reject file that is too large", async () => {
  const largeFile = new File(["x".repeat(20 * 1024 * 1024)], "large.txt");
  
  await expect(
    fileStorageService.uploadFile(largeFile)
  ).rejects.toThrow("ไฟล์ใหญ่เกินไป");
});
```

---

## 🚀 Future Enhancements

### Planned Features
- [ ] Copy/paste image upload
- [ ] Image gallery view
- [ ] Image cropping/editing
- [ ] Video preview player
- [ ] Audio player for audio files
- [ ] File compression
- [ ] Cloud storage integration (S3, Google Drive)
- [ ] Virus scanning
- [ ] File versioning
- [ ] Batch operations

### Performance Optimizations
- [ ] Lazy loading thumbnails
- [ ] Image optimization
- [ ] Progressive upload
- [ ] Resume failed uploads
- [ ] Upload queue management
- [ ] CDN integration

---

## ⚙️ Configuration

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Optional: Storage bucket name
NEXT_PUBLIC_UPLOAD_BUCKET=uploads
```

### Customize Upload Options

```typescript
import { fileStorageService } from "@/src/infrastructure/services/FileStorageService";

const customOptions = {
  bucket: "custom-bucket",
  path: "custom-path",
  maxFileSize: 20 * 1024 * 1024, // 20MB
  allowedTypes: ["image/png", "image/jpeg"],
  generateThumbnail: true,
};

await fileStorageService.uploadFile(file, customOptions);
```

---

## 📚 Related Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - โครงสร้างโปรเจค
- [CHECKLIST.md](./CHECKLIST.md) - รายการฟีเจอร์ทั้งหมด
- [README.md](./README.md) - ภาพรวมโปรเจค
- [SEARCH_FEATURE.md](./SEARCH_FEATURE.md) - ระบบค้นหา

---

## 👥 Contributors

- **Marosdee Uma** - Initial implementation

---

**Last Updated:** 2025-10-03  
**Status:** ✅ Production Ready
