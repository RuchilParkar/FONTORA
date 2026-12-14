import type { Metadata } from "next";
import { FontPairingWorkspace } from "@/components/tools/FontPairingWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Font Pairing Tool",
  description:
    "Pair open-source heading and body typefaces from the FONTORA library with live scale, weight, line-height, and spacing controls.",
  path: "/font-pairing",
});

export default function FontPairingPage() {
  return <FontPairingWorkspace />;
}
