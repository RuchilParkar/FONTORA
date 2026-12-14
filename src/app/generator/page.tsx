import type { Metadata } from "next";
import { UnicodeGeneratorWorkspace } from "@/components/generator/UnicodeGeneratorWorkspace";

export const metadata: Metadata = {
  title: "Generator",
  description:
    "Transform any text across 60+ Unicode styles including bold, italic, script, gothic, monospace, small caps, underline, and decorative variants.",
};

export default function GeneratorPage() {
  return <UnicodeGeneratorWorkspace />;
}
