"use client";

import { useRouter } from "next/navigation";

interface CTASectionProps {
  cta: {
    title: string;
    description: string;
    primaryCTA: string;
    secondaryCTA: string;
  };
}

export function CTASection({ cta }: CTASectionProps) {
  const router = useRouter();
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-10"></div>
        <div className="relative z-10">
          <h2 className="font-kanit text-4xl md:text-5xl font-bold text-white mb-6">
            {cta.title}
          </h2>
          <p className="font-kanit text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            {cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                router.push("/main");
              }}
              className="font-kanit px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              {cta.primaryCTA}
            </button>
            <button
              onClick={() => {
                router.push("/main");
              }}
              className="font-kanit px-8 py-4 bg-transparent text-white rounded-full text-lg font-semibold border-2 border-white hover:bg-white hover:text-purple-600 hover:scale-105 transition-all duration-200"
            >
              {cta.secondaryCTA}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
