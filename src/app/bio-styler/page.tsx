import type { Metadata } from "next";
import { BioStylerWorkspace } from "@/components/tools/BioStylerWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Instagram Bio Styler",
  description:
    "Craft multi-line Instagram and social bios with Unicode text styling, decorative symbols, templates, and live character limit tracking.",
  path: "/bio-styler",
});

export default function BioStylerPage() {
  return <BioStylerWorkspace />;
}
