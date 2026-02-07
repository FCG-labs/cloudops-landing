import { SmoothScroll } from "./components/SmoothScroll";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServiceShowcase3D } from "./components/ServiceShowcase3D";
import { CertificationBadges } from "./components/CertificationBadges";
import { ServiceFeatures } from "./components/ServiceFeatures";
import { ProcessSteps } from "./components/ProcessSteps";
import { PricingPlans } from "./components/PricingPlans";
import { Reviews } from "./components/Reviews";
import { FAQ } from "./components/FAQ";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen w-full bg-[#0A0A0F]">
        <Header />
        <main>
          <HeroSection />
          <ServiceShowcase3D />
          <CertificationBadges />
          <ServiceFeatures />
          <ProcessSteps />
          <PricingPlans />
          <Reviews />
          <FAQ />
          <CTASection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}