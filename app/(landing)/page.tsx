import { LandingView } from "@/src/presentation/components/landing/LandingView";
import { LandingPresenterFactory } from "@/src/presentation/presenters/landing/LandingPresenter";
import type { Metadata } from "next";

/**
 * Generate metadata for the landing page
 */
export async function generateMetadata(): Promise<Metadata> {
  const presenter = await LandingPresenterFactory.create();
  return presenter.generateMetadata();
}

/**
 * Landing page - Server Component for SEO optimization
 * Uses presenter pattern following Clean Architecture
 */
export default async function Home() {
  const presenter = await LandingPresenterFactory.create();
  const viewModel = await presenter.getViewModel();

  return <LandingView initialViewModel={viewModel} />;
}
