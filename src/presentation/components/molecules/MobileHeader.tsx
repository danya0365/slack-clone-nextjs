"use client";

import { Menu, Search, X } from "lucide-react";
import { IconButton } from "../atoms/IconButton";

interface MobileHeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
  onSearchClick?: () => void;
  showBackButton?: boolean;
  onBackClick?: () => void;
}

/**
 * MobileHeader - Header สำหรับมือถือ
 */
export function MobileHeader({
  title,
  subtitle,
  onMenuClick,
  onSearchClick,
  showBackButton = false,
  onBackClick,
}: MobileHeaderProps) {
  return (
    <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {showBackButton && onBackClick ? (
          <IconButton onClick={onBackClick} size="sm">
            <X className="w-5 h-5" />
          </IconButton>
        ) : (
          <IconButton onClick={onMenuClick} size="sm">
            <Menu className="w-6 h-6" />
          </IconButton>
        )}
        
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-semibold text-gray-900 dark:text-white truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{subtitle}</p>
          )}
        </div>
      </div>

      {onSearchClick && (
        <IconButton onClick={onSearchClick} size="sm">
          <Search className="w-5 h-5" />
        </IconButton>
      )}
    </header>
  );
}
