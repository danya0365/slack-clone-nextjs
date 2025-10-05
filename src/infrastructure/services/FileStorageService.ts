import { createClient } from "../supabase/client";
import type { 
  FileUpload, 
  FileMetadata, 
  UploadOptions, 
  UploadStatus 
} from "@/src/domain/entities/File";
import { DEFAULT_UPLOAD_OPTIONS, FILE_UPLOAD_ERRORS } from "@/src/domain/entities/File";

export class FileStorageService {
  private supabase = createClient();
  private defaultBucket = "uploads";

  /**
   * Upload a single file to Supabase Storage
   */
  async uploadFile(
    file: File,
    options: Partial<UploadOptions> = {},
    onProgress?: (progress: number) => void
  ): Promise<FileMetadata> {
    const opts = { ...DEFAULT_UPLOAD_OPTIONS, ...options };

    // Validate file size
    if (opts.maxFileSize && file.size > opts.maxFileSize) {
      throw new Error(FILE_UPLOAD_ERRORS.FILE_TOO_LARGE);
    }

    // Validate file type
    if (opts.allowedTypes && !opts.allowedTypes.includes(file.type)) {
      throw new Error(FILE_UPLOAD_ERRORS.INVALID_TYPE);
    }

    try {
      // Generate unique file name
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(2, 15);
      const fileExt = file.name.split(".").pop();
      const fileName = `${timestamp}_${randomStr}.${fileExt}`;
      const filePath = `${opts.path}/${fileName}`;

      // Upload to Supabase Storage
      const { data, error } = await this.supabase.storage
        .from(opts.bucket || this.defaultBucket)
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) {
        console.error("Upload error:", error);
        throw new Error(FILE_UPLOAD_ERRORS.UPLOAD_FAILED);
      }

      // Get public URL
      const { data: urlData } = this.supabase.storage
        .from(opts.bucket || this.defaultBucket)
        .getPublicUrl(filePath);

      const fileMetadata: FileMetadata = {
        id: data.path,
        fileName: file.name,
        fileType: fileExt || "unknown",
        fileSize: file.size,
        mimeType: file.type,
        url: urlData.publicUrl,
        uploadedBy: "", // Will be set by the caller
        uploadedAt: new Date(),
      };

      // Generate thumbnail for images
      if (opts.generateThumbnail && file.type.startsWith("image/")) {
        try {
          const thumbnail = await this.generateThumbnail(file);
          if (thumbnail) {
            const thumbPath = `${opts.path}/thumbnails/${fileName}`;
            const { data: thumbData } = await this.supabase.storage
              .from(opts.bucket || this.defaultBucket)
              .upload(thumbPath, thumbnail);

            if (thumbData) {
              const { data: thumbUrlData } = this.supabase.storage
                .from(opts.bucket || this.defaultBucket)
                .getPublicUrl(thumbPath);
              fileMetadata.thumbnailUrl = thumbUrlData.publicUrl;
            }
          }
        } catch (err) {
          console.warn("Thumbnail generation failed:", err);
          // Continue without thumbnail
        }
      }

      if (onProgress) {
        onProgress(100);
      }

      return fileMetadata;
    } catch (error) {
      console.error("File upload error:", error);
      throw error instanceof Error ? error : new Error(FILE_UPLOAD_ERRORS.UPLOAD_FAILED);
    }
  }

  /**
   * Upload multiple files
   */
  async uploadFiles(
    files: File[],
    options: Partial<UploadOptions> = {},
    onProgress?: (fileIndex: number, progress: number) => void
  ): Promise<FileMetadata[]> {
    const results: FileMetadata[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const metadata = await this.uploadFile(file, options, (progress) => {
          if (onProgress) {
            onProgress(i, progress);
          }
        });
        results.push(metadata);
      } catch (error) {
        console.error(`Failed to upload file ${file.name}:`, error);
        // Continue with other files
      }
    }

    return results;
  }

  /**
   * Delete a file from storage
   */
  async deleteFile(filePath: string, bucket?: string): Promise<void> {
    const { error } = await this.supabase.storage
      .from(bucket || this.defaultBucket)
      .remove([filePath]);

    if (error) {
      console.error("Delete error:", error);
      throw new Error("การลบไฟล์ล้มเหลว");
    }
  }

  /**
   * Generate thumbnail for image
   */
  private async generateThumbnail(file: File): Promise<Blob | null> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          
          const maxWidth = 200;
          const maxHeight = 200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;
          ctx?.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            resolve(blob);
          }, "image/jpeg", 0.7);
        };
        img.onerror = () => resolve(null);
        img.src = e.target?.result as string;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  /**
   * Get download URL for a file
   */
  async getDownloadUrl(filePath: string, bucket?: string): Promise<string> {
    const { data } = this.supabase.storage
      .from(bucket || this.defaultBucket)
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  /**
   * List files in a directory
   */
  async listFiles(path: string, bucket?: string): Promise<any[]> {
    const { data, error } = await this.supabase.storage
      .from(bucket || this.defaultBucket)
      .list(path);

    if (error) {
      console.error("List files error:", error);
      return [];
    }

    return data || [];
  }
}

export const fileStorageService = new FileStorageService();
