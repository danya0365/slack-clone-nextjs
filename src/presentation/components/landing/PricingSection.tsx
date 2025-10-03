"use client";

import type { LandingPricingPlan } from "@/src/presentation/presenters/landing/LandingPresenter";

interface PricingSectionProps {
  pricing: {
    badge: string;
    title: string;
    description: string;
    plans: LandingPricingPlan[];
  };
}

export function PricingSection({ pricing }: PricingSectionProps) {
  return (
    <section id="pricing" className="container mx-auto px-6 py-20 bg-white dark:bg-gray-900">
      <div className="text-center mb-16">
        <span className="font-kanit px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
          {pricing.badge}
        </span>
        <h2 className="font-kanit text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-6 mb-4">
          {pricing.title}
        </h2>
        <p className="font-kanit text-xl text-gray-600 dark:text-gray-400">
          {pricing.description}
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pricing.plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-2xl p-8 border-2 relative transition-all duration-200 ${
              plan.highlighted
                ? "bg-gradient-to-br from-purple-600 to-blue-600 border-purple-600 transform scale-105 shadow-2xl"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-400"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute top-4 right-4">
                <span className="font-kanit px-3 py-1 bg-white text-purple-600 rounded-full text-xs font-bold">
                  แนะนำ
                </span>
              </div>
            )}
            <h3
              className={`font-kanit text-2xl font-bold mb-2 ${
                plan.highlighted ? "text-white" : "text-gray-900 dark:text-white"
              }`}
            >
              {plan.thaiName}
            </h3>
            <p
              className={`font-kanit mb-6 ${
                plan.highlighted ? "text-purple-100" : "text-gray-600 dark:text-gray-400"
              }`}
            >
              {plan.description}
            </p>
            <div className="mb-6">
              <span
                className={`font-kanit text-5xl font-bold ${
                  plan.highlighted ? "text-white" : "text-gray-900 dark:text-white"
                }`}
              >
                ฿{plan.price}
              </span>
              <span
                className={`font-kanit ${
                  plan.highlighted ? "text-purple-100" : "text-gray-600 dark:text-gray-400"
                }`}
              >
                {plan.period}
              </span>
            </div>
            <button
              className={`font-kanit w-full px-6 py-3 rounded-full font-semibold transition-colors ${
                plan.buttonVariant === "primary"
                  ? "bg-white text-purple-600 hover:bg-purple-50"
                  : plan.buttonVariant === "secondary"
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              {plan.buttonText}
            </button>
            <ul className="font-kanit mt-8 space-y-4">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start">
                  <svg
                    className={`w-5 h-5 mr-3 mt-0.5 ${
                      plan.highlighted ? "text-white" : "text-green-500"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span
                    className={
                      plan.highlighted ? "text-white" : "text-gray-600 dark:text-gray-400"
                    }
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
