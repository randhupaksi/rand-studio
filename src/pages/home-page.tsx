import { FounderSection } from "@/components/sections/home/founder-section";
import { HomeCtaSection } from "@/components/sections/home/home-cta-section";
import { HomeHero } from "@/components/sections/home/home-hero";
import { ProblemSection } from "@/components/sections/home/problem-section";
import { ProcessSection } from "@/components/sections/home/process-section";
import { ProductFeatureSection } from "@/components/sections/home/product-feature-section";
import { ProofSection } from "@/components/sections/home/proof-section";
import { ServicesSection } from "@/components/sections/home/services-section";

export function HomePage() {
  return (
    <>
      <HomeHero />
      <ProblemSection />
      <ServicesSection />
      <ProductFeatureSection />
      <ProcessSection />
      <ProofSection />
      <FounderSection />
      <HomeCtaSection />
    </>
  );
}
