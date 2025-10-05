"use client";

import { X, File, Loader2, AlertCircle } from "lucide-react";
import type { FileUpload } from "@/src/domain/entities/File";
import { UploadStatus, formatFileSize, getFileIcon, isImageFile } from "@/src/domain/entities/File";

interface FilePreviewItemProps {
  upload: FileUpload;
  onRemove?: () => void;
  onRetry?: () => void;
  showProgress?: boolean;
}

/**
 * FilePreviewItem - แสดง preview ของไฟล์ที่กำลังอัพโหลดหรืออัพโหลดแล้ว
 */
export function FilePreviewItem({
  upload,
  onRemove,
  onRetry,
  showProgress = true,
}: FilePreviewItemProps) {
  const { file, progress, status, error, url } = upload;
  const isImage = isImageFile(file.type);

  return (
    <div className="relative group">
      <div
        className={`flex items-center gap-3 p-3 rounded-lg border ${
          status === UploadStatus.FAILED
            ? "border-red-200 bg-red-50"
            : status === UploadStatus.COMPLETED
            ? "border-green-200 bg-green-50"
            : "border-gray-200 bg-white"
        }`}
      >
        {/* Thumbnail or Icon */}
        <div className="flex-shrink-0">
          {isImage && url ? (
            <img
              src={url}
              alt={file.name}
              className="w-12 h-12 rounded object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded bg-gray-100 flex items-center justify-center text-2xl">
              {getFileIcon(file.type)}
            </div>
          )}
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {file.name}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
            
            {/* Status */}
            {status === UploadStatus.UPLOADING && showProgress && (
              <>
                <span className="text-xs text-gray-400">•</span>
                <p className="text-xs text-blue-600">{progress}%</p>
              </>
            )}
            {status === UploadStatus.COMPLETED && (
              <>
                <span className="text-xs text-gray-400">•</span>
                <p className="text-xs text-green-600">เสร็จสิ้น</p>
              </>
            )}
            {status === UploadStatus.FAILED && (
              <>
                <span className="text-xs text-gray-400">•</span>
                <p className="text-xs text-red-600">ล้มเหลว</p>
              </>
            )}
          </div>

          {/* Progress Bar */}
          {status === UploadStatus.UPLOADING && showProgress && (
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Error Message */}
          {status === UploadStatus.FAILED && error && (
            <p className="text-xs text-red-600 mt-1">{error}</p>
          )}
        </div>

        {/* Status Icon */}
        <div className="flex-shrink-0">
          {status === UploadStatus.UPLOADING && (
            <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
          )}
          {status === UploadStatus.FAILED && (
            <AlertCircle className="w-5 h-5 text-red-600" />
          )}
        </div>

        {/* Remove Button */}
        {onRemove && (status === UploadStatus.PENDING || status === UploadStatus.COMPLETED || status === UploadStatus.FAILED) && (
          <button
            onClick={onRemove}
            className="flex-shrink-0 p-1 rounded-full hover:bg-gray-200 transition-colors opacity-0 group-hover:opacity-100"
            title="ลบไฟล์"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        )}
      </div>

      {/* Retry Button for Failed Uploads */}
      {status === UploadStatus.FAILED && onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          ลองอีกครั้ง
        </button>
      )}
    </div>
  );
}
