export type SpecimenFamilyId = "serif" | "sans" | "mono";

export interface SpecimenFamilyOption {
  id: SpecimenFamilyId;
  label: string;
  classification: string;
  cssVariableClass: string;
  specimenNote: string;
}

export type UnicodePreviewStyleId =
  | "serif-bold"
  | "serif-italic"
  | "sans-bold"
  | "monospace"
  | "small-caps";

export interface UnicodePreviewResult {
  id: UnicodePreviewStyleId;
  label: string;
  tag: string;
  output: string;
}

export interface FeaturePillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface TypographyStyleGuide {
  id: string;
  name: string;
  specimenGlyph: string;
  specimenFontClass: string;
  sampleLine: string;
  traits: string;
  description: string;
  bestFor: string;
}
