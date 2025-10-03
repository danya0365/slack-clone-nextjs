"use client";

import type { LandingStats } from "@/src/presentation/presenters/landing/LandingPresenter";

interface AboutSectionProps {
  about: {
    badge: string;
    title: string;
    description: string;
    mission: {
      title: string;
      paragraphs: string[];
    };
    stats: LandingStats[];
  };
}

export function AboutSection({ about }: AboutSectionProps) {
  const values = [
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "รวดเร็ว",
      description: "ตอบสนองทันที ไม่มีดีเลย์",
    },
    {
      icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
      title: "ปลอดภัย",
      description: "ข้อมูลของคุณได้รับการปกป้อง",
    },
    {
      icon: "M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5",
      title: "ง่ายต่อการใช้งาน",
      description: "ออกแบบให้ใช้งานง่ายที่สุด",
    },
  ];

  return (
    <section id="about" className="container mx-auto px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
            {about.badge}
          </span>
          <h2 className="font-kanit text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-6 mb-4">
            {about.title}
          </h2>
          <p className="font-kanit text-xl text-gray-600 dark:text-gray-400">
            {about.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="font-kanit text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {about.mission.title}
            </h3>
            {about.mission.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-kanit text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-3xl p-12 text-center">
            <div className="grid grid-cols-2 gap-8">
              {about.stats.map((stat, index) => (
                <div key={index}>
                  <div className="font-kanit text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="font-kanit text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
          <h3 className="font-kanit text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            ค่านิยมของเรา
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-purple-600 dark:text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={value.icon}
                    />
                  </svg>
                </div>
                <h4 className="font-kanit text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {value.title}
                </h4>
                <p className="font-kanit text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
