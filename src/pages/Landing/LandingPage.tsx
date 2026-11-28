import AiBanner from "@/pages/Landing/components/AiBanner";
import CtaSection from "@/pages/Landing/components/CtaSection";
import CustomerStoriesSection from "@/pages/Landing/components/CustomerStoriesSection";
import DownloadAppsSection from "@/pages/Landing/components/DownloadAppsSection";
import FloatingTaskMorph from "@/pages/Landing/components/FloatingTaskMorph";
import Footer from "@/pages/Landing/components/Footer";
import Header from "@/pages/Landing/components/Header";
import HeroSection from "@/pages/Landing/components/HeroSection";
import IntegrationsSection from "@/pages/Landing/components/IntegrationsSection";
import LightweightSystem from "@/pages/Landing/components/LightweightSystem";
import OneTodoistSection from "@/pages/Landing/components/OneTodoistSection";
import PressAwardsSection from "@/pages/Landing/components/PressAwardsSection";
import ReviewsSection from "@/pages/Landing/components/ReviewsSection";
import ShowcaseVideoSection from "@/pages/Landing/components/ShowcaseVideoSection";
import StatsSection from "@/pages/Landing/components/StatsSection";
import TeamVisibilitySection from "@/pages/Landing/components/TeamVisibilitySection";
import WorkFlowSection from "@/pages/Landing/components/WorkFlowSection";

export default function LandingPage() {
  return (
    <div className="bg-[#fcfcfc]">
      <Header />
      <HeroSection />
      <ShowcaseVideoSection />
      <PressAwardsSection />
      <FloatingTaskMorph />
      <LightweightSystem />
      <IntegrationsSection />
      <AiBanner />
      <WorkFlowSection />
      <TeamVisibilitySection />
      <OneTodoistSection />
      <CustomerStoriesSection />
      <DownloadAppsSection />
      <StatsSection />
      <ReviewsSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
