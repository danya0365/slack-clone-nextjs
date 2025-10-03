"use client";

import { useLandingPresenter } from "@/src/presentation/presenters/landing/useLandingPresenter";
import type { LandingViewModel } from "@/src/presentation/presenters/landing/LandingPresenter";
import { LandingNav } from "./LandingNav";
import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { PricingSection } from "./PricingSection";
import { AboutSection } from "./AboutSection";
import { CTASection } from "./CTASection";
import { LandingFooter } from "./LandingFooter";

interface LandingViewProps {
  initialViewModel: LandingViewModel;
}

export function LandingView({ initialViewModel }: LandingViewProps) {
  const { viewModel, scrollToSection } = useLandingPresenter(initialViewModel);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      <LandingNav onNavigate={scrollToSection} />
      <HeroSection hero={viewModel.hero} />
      <FeaturesSection />
      <PricingSection pricing={viewModel.pricing} />
      <AboutSection about={viewModel.about} />
      <CTASection cta={viewModel.cta} />
      <LandingFooter />
    </div>
  );
}
