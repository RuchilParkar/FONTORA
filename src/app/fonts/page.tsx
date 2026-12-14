import type { Metadata } from "next";
import { FontExplorerWorkspace } from "@/components/fonts/FontExplorerWorkspace";

export const metadata: Metadata = {
  title: "Fonts",
  description:
    "Explore 35 open-source web typefaces across Sans Serif, Serif, Display, Handwriting, and Monospace with live typographic controls.",
};

export default function FontsPage() {
  return <FontExplorerWorkspace />;
}
