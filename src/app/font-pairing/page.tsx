import type { Metadata } from "next";
import { FontPairingWorkspace } from "@/components/tools/FontPairingWorkspace";

export const metadata: Metadata = {
  title: "Font Pairing Tool",
  description:
    "Pair open-source heading and body typefaces from the FONTORA library with live scale, weight, line-height, and spacing controls.",
};

export default function FontPairingPage() {
  return <FontPairingWorkspace />;
}
