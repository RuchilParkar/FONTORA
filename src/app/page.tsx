import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { TypographyStylesSection } from "@/components/home/TypographyStylesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureShowcase />
      <TypographyStylesSection />
    </>
  );
}
