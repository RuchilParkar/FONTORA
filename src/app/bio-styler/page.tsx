import type { Metadata } from "next";
import { BioStylerWorkspace } from "@/components/tools/BioStylerWorkspace";

export const metadata: Metadata = {
  title: "Instagram Bio Styler",
  description:
    "Craft multi-line Instagram and social bios with Unicode text styling, decorative symbols, templates, and live character limit tracking.",
};

export default function BioStylerPage() {
  return <BioStylerWorkspace />;
}
