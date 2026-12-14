import type { Metadata } from "next";
import { UnicodeGeneratorWorkspace } from "@/components/generator/UnicodeGeneratorWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Unicode Text Generator",
  description:
    "Transform any text across 62 Unicode styles including bold, italic, script, gothic, monospace, small caps, underline, and decorative variants.",
  path: "/generator",
});

export default function GeneratorPage() {
  return <UnicodeGeneratorWorkspace />;
}
