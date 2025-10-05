"use client";

import { useState, useCallback, DragEvent } from "react";
import { Upload } from "lucide-react";

interface FileUploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  maxFiles?: number;
  disabled?: boolean;
}

/**
 * FileUploadZone - Drag & Drop zone สำหรับอัพโหลดไฟล์
 */
export function FileUploadZone({
  onFilesSelected,
  accept,
  maxFiles,
  disabled = false,
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    const limitedFiles = maxFiles ? files.slice(0, maxFiles) : files;
    
    if (limitedFiles.length > 0) {
      onFilesSelected(limitedFiles);
    }
  }, [disabled, maxFiles, onFilesSelected]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const limitedFiles = maxFiles ? files.slice(0, maxFiles) : files;
    
    if (limitedFiles.length > 0) {
      onFilesSelected(limitedFiles);
    }
    // Reset input
    e.target.value = "";
  }, [maxFiles, onFilesSelected]);

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`
        relative border-2 border-dashed rounded-lg p-8 text-center transition-colors
        ${isDragging 
          ? "border-blue-500 bg-blue-50" 
          : "border-gray-300 bg-gray-50"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-blue-400"}
      `}
    >
      <input
        type="file"
        accept={accept}
        multiple={!maxFiles || maxFiles > 1}
        onChange={handleFileInputChange}
        disabled={disabled}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />

      <div className="flex flex-col items-center gap-2">
        <Upload className={`w-12 h-12 ${isDragging ? "text-blue-500" : "text-gray-400"}`} />
        
        <div>
          <p className="text-sm font-medium text-gray-700">
            {isDragging ? "วางไฟล์ที่นี่" : "ลากไฟล์มาวางที่นี่"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            หรือคลิกเพื่อเลือกไฟล์
          </p>
        </div>

        {maxFiles && (
          <p className="text-xs text-gray-400 mt-2">
            สูงสุด {maxFiles} ไฟล์
          </p>
        )}
      </div>
    </div>
  );
}
