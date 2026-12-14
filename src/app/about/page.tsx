import type { Metadata } from "next";
import { EmptyRouteShell } from "@/components/ui/EmptyRouteShell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Editorial philosophy and foundation notes behind FONTORA.",
};

export default function AboutPage() {
  return (
    <EmptyRouteShell
      routeLabel="/about"
      title="About FONTORA"
      description="FONTORA is built around a simple premise: thoughtful typography changes how words are felt, whether set in real web typefaces or portable Unicode characters."
      plannedScope={[
        "Editorial principles behind FONTORA's restrained design language",
        "Notes on Unicode glyph compatibility and accessibility considerations",
        "Guidance on pairing real web fonts for editorial and product interfaces",
      ]}
      secondaryHref="/#features"
      secondaryLabel="View Core Capabilities"
    />
  );
}
