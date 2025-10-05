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
  maxFileSize?: number; // bytes
  allowedTypes?: string[]; // mime types
  generateThumbnail?: boolean;
}

export const DEFAULT_UPLOAD_OPTIONS: UploadOptions = {
  bucket: "uploads",
  path: "files",
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    // Images
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/svg+xml",
    // Documents
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    // Text
    "text/plain",
    "text/csv",
    "text/markdown",
    // Archives
    "application/zip",
    "application/x-rar-compressed",
    // Others
    "application/json",
  ],
  generateThumbnail: true,
};

export const FILE_UPLOAD_ERRORS = {
  FILE_TOO_LARGE: "ไฟล์ใหญ่เกินไป",
  INVALID_TYPE: "ประเภทไฟล์ไม่ถูกต้อง",
  UPLOAD_FAILED: "การอัพโหลดล้มเหลว",
  NO_FILE: "กรุณาเลือกไฟล์",
  NETWORK_ERROR: "เกิดข้อผิดพลาดเครือข่าย",
};

export function getFileIcon(mimeType: string): string {
  if (mimeType.startsWith("image/")) return "🖼️";
  if (mimeType.startsWith("video/")) return "🎥";
  if (mimeType.startsWith("audio/")) return "🎵";
  if (mimeType === "application/pdf") return "📄";
  if (mimeType.includes("word")) return "📝";
  if (mimeType.includes("excel") || mimeType.includes("spreadsheet")) return "📊";
  if (mimeType.includes("powerpoint") || mimeType.includes("presentation")) return "📊";
  if (mimeType.includes("zip") || mimeType.includes("rar")) return "🗜️";
  return "📎";
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

export function isImageFile(mimeType: string): boolean {
  return mimeType.startsWith("image/");
}

export function isVideoFile(mimeType: string): boolean {
  return mimeType.startsWith("video/");
}

export function isAudioFile(mimeType: string): boolean {
  return mimeType.startsWith("audio/");
}
