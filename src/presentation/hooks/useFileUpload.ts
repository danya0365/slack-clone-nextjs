"use client";

import { useState, useCallback } from "react";
import { fileStorageService } from "@/src/infrastructure/services/FileStorageService";
import type { FileUpload, FileMetadata, UploadOptions } from "@/src/domain/entities/File";
import { UploadStatus } from "@/src/domain/entities/File";

export function useFileUpload() {
  const [uploads, setUploads] = useState<Map<string, FileUpload>>(new Map());
  const [isUploading, setIsUploading] = useState(false);

  /**
   * Upload a single file
   */
  const uploadFile = useCallback(async (
    file: File,
    options?: Partial<UploadOptions>
  ): Promise<FileMetadata | null> => {
    const fileId = `${file.name}-${Date.now()}`;

    // Add to uploads map
    setUploads(prev => {
      const newMap = new Map(prev);
      newMap.set(fileId, {
        file,
        progress: 0,
        status: UploadStatus.PENDING,
      });
      return newMap;
    });

    setIsUploading(true);

    try {
      // Update status to uploading
      setUploads(prev => {
        const newMap = new Map(prev);
        const upload = newMap.get(fileId);
        if (upload) {
          newMap.set(fileId, {
            ...upload,
            status: UploadStatus.UPLOADING,
          });
        }
        return newMap;
      });

      // Upload file
      const metadata = await fileStorageService.uploadFile(
        file,
        options,
        (progress) => {
          setUploads(prev => {
            const newMap = new Map(prev);
            const upload = newMap.get(fileId);
            if (upload) {
              newMap.set(fileId, {
                ...upload,
                progress,
              });
            }
            return newMap;
          });
        }
      );

      // Update status to completed
      setUploads(prev => {
        const newMap = new Map(prev);
        newMap.set(fileId, {
          file,
          progress: 100,
          status: UploadStatus.COMPLETED,
          url: metadata.url,
          id: metadata.id,
        });
        return newMap;
      });

      setIsUploading(false);
      return metadata;
    } catch (error) {
      // Update status to failed
      setUploads(prev => {
        const newMap = new Map(prev);
        newMap.set(fileId, {
          file,
          progress: 0,
          status: UploadStatus.FAILED,
          error: error instanceof Error ? error.message : "เกิดข้อผิดพลาด",
        });
        return newMap;
      });

      setIsUploading(false);
      console.error("Upload error:", error);
      return null;
    }
  }, []);

  /**
   * Upload multiple files
   */
  const uploadFiles = useCallback(async (
    files: File[],
    options?: Partial<UploadOptions>
  ): Promise<FileMetadata[]> => {
    setIsUploading(true);
    const results: FileMetadata[] = [];

    for (const file of files) {
      const metadata = await uploadFile(file, options);
      if (metadata) {
        results.push(metadata);
      }
    }

    setIsUploading(false);
    return results;
  }, [uploadFile]);

  /**
   * Clear a specific upload
   */
  const clearUpload = useCallback((fileId: string) => {
    setUploads(prev => {
      const newMap = new Map(prev);
      newMap.delete(fileId);
      return newMap;
    });
  }, []);

  /**
   * Clear all uploads
   */
  const clearAll = useCallback(() => {
    setUploads(new Map());
    setIsUploading(false);
  }, []);

  /**
   * Get upload by file ID
   */
  const getUpload = useCallback((fileId: string): FileUpload | undefined => {
    return uploads.get(fileId);
  }, [uploads]);

  /**
   * Get all uploads as array
   */
  const getAllUploads = useCallback((): FileUpload[] => {
    return Array.from(uploads.values());
  }, [uploads]);

  /**
   * Retry failed upload
   */
  const retryUpload = useCallback(async (fileId: string, options?: Partial<UploadOptions>) => {
    const upload = uploads.get(fileId);
    if (!upload) return null;

    // Remove the failed upload
    clearUpload(fileId);

    // Try uploading again
    return await uploadFile(upload.file, options);
  }, [uploads, clearUpload, uploadFile]);

  return {
    uploads: getAllUploads(),
    isUploading,
    uploadFile,
    uploadFiles,
    clearUpload,
    clearAll,
    getUpload,
    retryUpload,
  };
}
