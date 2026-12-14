import {
  FONT_REGISTRY,
  getClosestAvailableWeight,
  getFontBySlug,
  getWeightLabel,
} from "@/lib/fonts/registry";
import type { FontFamilyRecord } from "@/types/fonts";
import type { FontPairingConfig } from "@/types/tools";

export const DEFAULT_PAIRING_HEADING = "Good typography is invisible until it speaks.";
export const DEFAULT_PAIRING_BODY =
  "Pairing a poised display or editorial serif with a calm, open sans-serif creates natural hierarchy without relying on heavy color or decorative clutter. Adjust scale, weight, and leading until the page breathes effortlessly.";

export const DEFAULT_FONT_PAIRING: FontPairingConfig = {
  id: "newsreader__dm-sans__500__400",
  headingFontId: "newsreader",
  bodyFontId: "dm-sans",
  headingWeight: 500,
  bodyWeight: 400,
  headingSize: 44,
  bodySize: 17,
  headingLineHeight: 1.12,
  bodyLineHeight: 1.7,
  headingLetterSpacing: -0.02,
  bodyLetterSpacing: 0,
};

export interface CuratedPairingPreset {
  label: string;
  note: string;
  config: FontPairingConfig;
}

export const CURATED_PAIRING_PRESETS: CuratedPairingPreset[] = [
  {
    label: "Newsreader + DM Sans",
    note: "Warm editorial serif paired with crisp geometric UI sans",
    config: DEFAULT_FONT_PAIRING,
  },
  {
    label: "Playfair Display + Work Sans",
    note: "High-contrast transitional headline with balanced grotesque body",
    config: {
      id: "playfair-display__work-sans__600__400",
      headingFontId: "playfair-display",
      bodyFontId: "work-sans",
      headingWeight: 600,
      bodyWeight: 400,
      headingSize: 46,
      bodySize: 16,
      headingLineHeight: 1.1,
      bodyLineHeight: 1.65,
      headingLetterSpacing: -0.02,
      bodyLetterSpacing: 0,
    },
  },
  {
    label: "Fraunces + Plus Jakarta Sans",
    note: "Soft sculptural display serif with friendly modern proportions",
    config: {
      id: "fraunces__plus-jakarta-sans__600__400",
      headingFontId: "fraunces",
      bodyFontId: "plus-jakarta-sans",
      headingWeight: 600,
      bodyWeight: 400,
      headingSize: 44,
      bodySize: 16,
      headingLineHeight: 1.12,
      bodyLineHeight: 1.65,
      headingLetterSpacing: -0.02,
      bodyLetterSpacing: 0,
    },
  },
  {
    label: "Syne + IBM Plex Mono",
    note: "Architectural display grotesque with crisp technical monospace",
    config: {
      id: "syne__ibm-plex-mono__700__400",
      headingFontId: "syne",
      bodyFontId: "ibm-plex-mono",
      headingWeight: 700,
      bodyWeight: 400,
      headingSize: 42,
      bodySize: 15,
      headingLineHeight: 1.1,
      bodyLineHeight: 1.7,
      headingLetterSpacing: -0.02,
      bodyLetterSpacing: 0,
    },
  },
  {
    label: "Cormorant Garamond + Inter",
    note: "Delicate classical serif balanced against clean screen readability",
    config: {
      id: "cormorant-garamond__inter__600__400",
      headingFontId: "cormorant-garamond",
      bodyFontId: "inter",
      headingWeight: 600,
      bodyWeight: 400,
      headingSize: 48,
      bodySize: 16,
      headingLineHeight: 1.08,
      bodyLineHeight: 1.65,
      headingLetterSpacing: -0.01,
      bodyLetterSpacing: 0,
    },
  },
];

export function buildPairingId(config: Omit<FontPairingConfig, "id">): string {
  return `${config.headingFontId}__${config.bodyFontId}__${config.headingWeight}__${config.bodyWeight}`;
}

export function resolveFontOrFallback(fontId: string): FontFamilyRecord {
  return getFontBySlug(fontId) ?? FONT_REGISTRY[0];
}

export function pickRandomFontPairing(
  currentHeadingId: string,
  currentBodyId: string
): FontPairingConfig {
  const headingPool = FONT_REGISTRY.filter(
    (font) =>
      (font.category === "Display" ||
        font.category === "Serif" ||
        font.category === "Sans Serif") &&
      font.id !== currentHeadingId
  );

  const bodyPool = FONT_REGISTRY.filter(
    (font) =>
      (font.category === "Sans Serif" ||
        font.category === "Serif" ||
        font.category === "Monospace") &&
      font.id !== currentBodyId
  );

  const headingFont =
    headingPool[Math.floor(Math.random() * headingPool.length)] ??
    FONT_REGISTRY[0];
  const filteredBodyPool = bodyPool.filter(
    (font) => font.id !== headingFont.id
  );
  const bodyFont =
    filteredBodyPool[Math.floor(Math.random() * filteredBodyPool.length)] ??
    FONT_REGISTRY[1];

  const headingWeight = getClosestAvailableWeight(headingFont, 600);
  const bodyWeight = getClosestAvailableWeight(bodyFont, 400);

  const base = {
    headingFontId: headingFont.id,
    bodyFontId: bodyFont.id,
    headingWeight,
    bodyWeight,
    headingSize: 44,
    bodySize: bodyFont.category === "Monospace" ? 15 : 17,
    headingLineHeight: 1.12,
    bodyLineHeight: 1.7,
    headingLetterSpacing: -0.02,
    bodyLetterSpacing: 0,
  };

  return {
    id: buildPairingId(base),
    ...base,
  };
}

export function formatPairingInfo(
  config: FontPairingConfig,
  headingFont: FontFamilyRecord,
  bodyFont: FontFamilyRecord
): string {
  const hWeight = getClosestAvailableWeight(headingFont, config.headingWeight);
  const bWeight = getClosestAvailableWeight(bodyFont, config.bodyWeight);

  return [
    `FONTORA Typography Pairing`,
    `Heading: ${headingFont.name} (${headingFont.category})`,
    `  Weight: ${hWeight} (${getWeightLabel(hWeight)})`,
    `  Size: ${config.headingSize}px · Line-height: ${config.headingLineHeight.toFixed(2)} · Tracking: ${config.headingLetterSpacing.toFixed(2)}em`,
    `  Licence: ${headingFont.licenseName} (${headingFont.googleFontsUrl})`,
    ``,
    `Body: ${bodyFont.name} (${bodyFont.category})`,
    `  Weight: ${bWeight} (${getWeightLabel(bWeight)})`,
    `  Size: ${config.bodySize}px · Line-height: ${config.bodyLineHeight.toFixed(2)} · Tracking: ${config.bodyLetterSpacing.toFixed(2)}em`,
    `  Licence: ${bodyFont.licenseName} (${bodyFont.googleFontsUrl})`,
    ``,
    `/* CSS Reference */`,
    `--font-heading: "${headingFont.name}", ${headingFont.fallbackStack};`,
    `--font-body: "${bodyFont.name}", ${bodyFont.fallbackStack};`,
  ].join("\n");
}
