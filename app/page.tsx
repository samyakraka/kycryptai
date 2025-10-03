import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/landing/hero-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { TrustedBySection } from "@/components/landing/trusted-by-section"
import { DemoSection } from "@/components/landing/demo-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TrustedBySection />
        <DemoSection />
      </main>
      <Footer />
    </div>
  )
}
