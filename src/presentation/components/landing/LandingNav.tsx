"use client";

import { useRouter } from "next/navigation";

interface LandingNavProps {
  onNavigate: (sectionId: string) => void;
}

export function LandingNav({ onNavigate }: LandingNavProps) {
  const router = useRouter();
  return (
    <nav className="container mx-auto px-6 py-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <span className="font-kanit text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            ChatApp
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => onNavigate("features")}
            className="font-kanit text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            ฟีเจอร์
          </button>
          <button
            onClick={() => onNavigate("pricing")}
            className="font-kanit text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            ราคา
          </button>
          <button
            onClick={() => onNavigate("about")}
            className="font-kanit text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            เกี่ยวกับเรา
          </button>
          <button
            onClick={() => router.push("/main")}
            className="font-kanit px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            เริ่มใช้งาน
          </button>
        </div>
      </div>
    </nav>
  );
}
