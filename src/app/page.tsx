import type { Metadata } from "next";
import { FeatureShowcase } from "@/components/home/FeatureShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { TypographyStylesSection } from "@/components/home/TypographyStylesSection";
import { createPageMetadata, SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    path: "/",
  }),
  title: {
    absolute: `FONTORA — ${SITE_TAGLINE}`,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureShowcase />
      <TypographyStylesSection />
    </>
  );
}
