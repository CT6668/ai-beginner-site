import SiteHeader from "../components/SiteHeader";
import HeroSection from "../components/HeroSection";
import LearningModulesSection from "../components/LearningModulesSection";
import AudienceAndFaqSection from "../components/AudienceAndFaqSection";
import CtaFooterSection from "../components/CtaFooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-900">
      <SiteHeader />

      <main>
        <HeroSection />

        <LearningModulesSection />

        <AudienceAndFaqSection />

        <CtaFooterSection />
      </main>
    </div>
  );
}
