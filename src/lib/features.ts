import type { FeaturePillar } from "@/types/typography";

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: "unicode-generator",
    eyebrow: "01 · Portable Character Styling",
    title: "Unicode Text Generator",
    description:
      "Transform ordinary sentences into distinct Unicode typographic variants that paste cleanly into bios, notes, captions, and plain-text tools without installing font files.",
    highlights: [
      "Mathematical serif, italic, monospace, and small-cap codepoint sets",
      "Instant one-click copy with live character previews",
      "Consistent legibility checks across plain-text destinations",
    ],
    ctaLabel: "Explore Generator Route",
    ctaHref: "/generator",
  },
  {
    id: "real-font-explorer",
    eyebrow: "02 · Curated Type Specimens",
    title: "Real Font Explorer",
    description:
      "Inspect genuine web typefaces with calibrated specimen sheets, weight scales, and pairing notes built for editorial layouts, interfaces, and brand systems.",
    highlights: [
      "Filter by classification: serif, sans-serif, monospace, and display",
      "Compare optical contrast, x-height, and line-height side by side",
      "Save favorite families locally for quick project reference",
    ],
    ctaLabel: "Browse Font Explorer",
    ctaHref: "/fonts",
  },
];
