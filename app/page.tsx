import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { TargetAudienceSection } from "@/components/landing/target-audience-section";
import { SecuritySection } from "@/components/landing/security-section";
import { TrustedBySection } from "@/components/landing/trusted-by-section";
import { DemoSection } from "@/components/landing/demo-section";
import { TechnologySection } from "@/components/landing/technology-section";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TargetAudienceSection />
        <SecuritySection />
        <TrustedBySection />
        <DemoSection />
        <TechnologySection />
      </main>
      <Footer />
    </div>
  );
}
