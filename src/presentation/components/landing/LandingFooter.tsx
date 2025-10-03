"use client";

export function LandingFooter() {
  return (
    <footer className="container mx-auto px-6 py-12 border-t border-gray-200 dark:border-gray-800">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg"></div>
          <span className="font-kanit text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            ChatApp
          </span>
        </div>
        <p className="font-kanit text-gray-600 dark:text-gray-400">
          © 2025 ChatApp. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
