"use client";

import { Download, ExternalLink } from "lucide-react";
import type { MessageAttachment } from "@/src/domain/entities/Message";
import { formatFileSize, getFileIcon, isImageFile } from "@/src/domain/entities/File";

interface MessageAttachmentProps {
  attachment: MessageAttachment;
}

/**
 * MessageAttachment - แสดงไฟล์แนบในข้อความ
 */
export function MessageAttachmentItem({ attachment }: MessageAttachmentProps) {
  const { fileName, fileUrl, fileType, fileSize, thumbnailUrl } = attachment;
  const isImage = isImageFile(`image/${fileType}`);

  const handleDownload = () => {
    window.open(fileUrl, "_blank");
  };

  return (
    <div className="mt-2">
      {isImage ? (
        // Image Preview
        <div className="relative group max-w-sm">
          <img
            src={thumbnailUrl || fileUrl}
            alt={fileName}
            className="rounded-lg border border-gray-200 max-h-64 w-auto cursor-pointer hover:opacity-90 transition-opacity"
            onClick={handleDownload}
          />
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleDownload}
              className="p-2 bg-black/50 hover:bg-black/70 rounded-lg backdrop-blur-sm"
              title="ดาวน์โหลด"
            >
              <Download className="w-4 h-4 text-white" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">{fileName}</p>
        </div>
      ) : (
        // File Card
        <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 max-w-sm hover:bg-gray-100 transition-colors">
          <div className="text-3xl flex-shrink-0">
            {getFileIcon(`application/${fileType}`)}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {fileName}
            </p>
            <p className="text-xs text-gray-500">
              {formatFileSize(fileSize)}
            </p>
          </div>

          <div className="flex gap-1 flex-shrink-0">
            <button
              onClick={handleDownload}
              className="p-2 hover:bg-gray-200 rounded transition-colors"
              title="ดาวน์โหลด"
            >
              <Download className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={() => window.open(fileUrl, "_blank")}
              className="p-2 hover:bg-gray-200 rounded transition-colors"
              title="เปิดในแท็บใหม่"
            >
              <ExternalLink className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface MessageAttachmentsListProps {
  attachments: MessageAttachment[];
}

/**
 * MessageAttachmentsList - แสดงรายการไฟล์แนบทั้งหมด
 */
export function MessageAttachmentsList({ attachments }: MessageAttachmentsListProps) {
  if (!attachments || attachments.length === 0) return null;

  return (
    <div className="space-y-2">
      {attachments.map((attachment) => (
        <MessageAttachmentItem
          key={attachment.id}
          attachment={attachment}
        />
      ))}
    </div>
  );
}
