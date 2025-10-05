"use client";

import { useRef } from "react";
import { Paperclip, Image as ImageIcon } from "lucide-react";

interface FileUploadButtonProps {
  onFileSelect: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  variant?: "default" | "image";
}

/**
 * FileUploadButton - ปุ่มสำหรับเลือกไฟล์อัพโหลด
 */
export function FileUploadButton({
  onFileSelect,
  accept,
  multiple = true,
  disabled = false,
  variant = "default",
}: FileUploadButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFileSelect(files);
    }
    // Reset input so same file can be selected again
    e.target.value = "";
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled}
        className={`p-2 rounded-lg transition-colors ${
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gray-100"
        }`}
        title={variant === "image" ? "แนบรูปภาพ" : "แนบไฟล์"}
      >
        {variant === "image" ? (
          <ImageIcon className="w-5 h-5 text-gray-600" />
        ) : (
          <Paperclip className="w-5 h-5 text-gray-600" />
        )}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
        className="hidden"
      />
    </>
  );
}
