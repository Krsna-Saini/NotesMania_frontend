import { HeroSection } from "@/components/about/hero-section";
import { MissionSection } from "@/components/about/mission-section";
import { HowItWorksSection } from "@/components/about/how-it-works";
import { FeaturesSection } from "@/components/about/feature-section";
import { TeamSection } from "@/components/about/team-section";
import { TestimonialsSection } from "@/components/about/testimonial";
import { CTASection } from "@/components/about/cta-section";
import Footer from "@/components/Home/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <MissionSection />
      <HowItWorksSection />
      <FeaturesSection />
      <TeamSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;