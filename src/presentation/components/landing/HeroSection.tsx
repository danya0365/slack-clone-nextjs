"use client";

import { useRouter } from "next/navigation";

interface HeroSectionProps {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCTA: string;
    secondaryCTA: string;
    userCount: string;
  };
}

export function HeroSection({ hero }: HeroSectionProps) {
  const router = useRouter();
  return (
    <section className="container mx-auto px-6 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-block">
            <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
              {hero.badge}
            </span>
          </div>
          <h1 className="font-kanit text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
            {hero.title}
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {hero.subtitle}
            </span>
          </h1>
          <p className="font-kanit text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            {hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                router.push("/main");
              }}
              className="font-kanit px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              {hero.primaryCTA}
            </button>
            <button
              onClick={() => {
                router.push("/main");
              }}
              className="font-kanit px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-full text-lg font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-purple-600 dark:hover:border-purple-400 hover:scale-105 transition-all duration-200"
            >
              {hero.secondaryCTA}
            </button>
          </div>
          <div className="flex items-center space-x-8 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 border-2 border-white dark:border-gray-800"
                />
              ))}
            </div>
            <div className="font-kanit">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-bold text-gray-900 dark:text-white">
                  {hero.userCount}
                </span>{" "}
                ผู้ใช้งานทั่วโลก
              </p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-3xl blur-3xl opacity-20"></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400"></div>
                <div className="flex-1">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-600 rounded w-32"></div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-4">
                <div className="h-3 bg-purple-200 dark:bg-purple-800 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-purple-200 dark:bg-purple-800 rounded w-1/2"></div>
              </div>
              <div className="flex items-center space-x-3 justify-end">
                <div className="flex-1 text-right">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2 ml-auto"></div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-600 rounded w-32 ml-auto"></div>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-green-400"></div>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-4 ml-auto max-w-xs">
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
