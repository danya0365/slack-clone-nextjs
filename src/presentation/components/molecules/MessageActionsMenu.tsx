"use client";

import { useState, useRef, useEffect } from "react";
import { Edit2, Trash2, Copy, Pin, MoreVertical } from "lucide-react";
import type { Message } from "@/src/domain/entities/Message";

interface MessageActionsMenuProps {
  message: Message;
  isCurrentUser: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onCopy?: () => void;
  onPin?: () => void;
}

/**
 * MessageActionsMenu - Dropdown menu สำหรับ actions ของข้อความ
 */
export function MessageActionsMenu({
  message,
  isCurrentUser,
  onEdit,
  onDelete,
  onCopy,
  onPin,
}: MessageActionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleEdit = () => {
    onEdit?.();
    setIsOpen(false);
  };

  const handleDelete = () => {
    onDelete?.();
    setIsOpen(false);
  };

  const handleCopy = () => {
    onCopy?.();
    setIsOpen(false);
  };

  const handlePin = () => {
    onPin?.();
    setIsOpen(false);
  };

  if (message.isDeleted) return null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        title="เพิ่มเติม"
      >
        <MoreVertical className="w-4 h-4 text-gray-600 dark:text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 py-1">
          {/* Copy message */}
          <button
            onClick={handleCopy}
            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-200"
          >
            <Copy className="w-4 h-4" />
            <span>คัดลอกข้อความ</span>
          </button>

          {/* Pin message */}
          <button
            onClick={handlePin}
            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-200"
          >
            <Pin className="w-4 h-4" />
            <span>ปักหมุด</span>
          </button>

          {/* Only show edit/delete for current user */}
          {isCurrentUser && (
            <>
              <div className="border-t border-gray-200 dark:border-gray-700 my-1" />
              
              {/* Edit message */}
              <button
                onClick={handleEdit}
                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2 text-gray-700 dark:text-gray-200"
              >
                <Edit2 className="w-4 h-4" />
                <span>แก้ไขข้อความ</span>
              </button>

              {/* Delete message */}
              <button
                onClick={handleDelete}
                className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 text-red-600 dark:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
                <span>ลบข้อความ</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
