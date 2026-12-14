import type { Metadata } from "next";
import { EmptyRouteShell } from "@/components/ui/EmptyRouteShell";

export const metadata: Metadata = {
  title: "Fonts",
  description:
    "Real Font Explorer route for inspecting curated web typography specimens and pairings.",
};

export default function FontsPage() {
  return (
    <EmptyRouteShell
      routeLabel="/fonts"
      title="Real Font Explorer"
      description="This route will present curated web typefaces with adjustable specimen controls, classification filters, and editorial pairing guidance."
      plannedScope={[
        "Curated font directory organized by Serif, Sans-Serif, Monospace, and Display",
        "Interactive size, tracking, line-height, and weight inspection controls",
        "Specimen sheets with pairing notes and local favorite saving",
      ]}
      secondaryHref="/#styles"
      secondaryLabel="Read Typography Primer"
    />
  );
}
