import { useState } from "react";
import type { LandingViewModel } from "./LandingPresenter";

export interface LandingPresenterHook {
  viewModel: LandingViewModel;
  scrollToSection: (sectionId: string) => void;
}

/**
 * Custom hook for Landing presenter
 * Provides state management and actions for Landing page
 */
export function useLandingPresenter(
  initialViewModel: LandingViewModel
): LandingPresenterHook {
  const [viewModel] = useState<LandingViewModel>(initialViewModel);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return {
    viewModel,
    scrollToSection,
  };
}
