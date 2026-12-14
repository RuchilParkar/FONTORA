import type { Metadata } from "next";
import { FontExplorerWorkspace } from "@/components/fonts/FontExplorerWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Real Font Explorer",
  description:
    "Explore 35 open-source web typefaces across Sans Serif, Serif, Display, Handwriting, and Monospace with live typographic controls.",
  path: "/fonts",
});

export default function FontsPage() {
  return <FontExplorerWorkspace />;
}
