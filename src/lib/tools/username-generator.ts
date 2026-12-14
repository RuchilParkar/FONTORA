import { UNICODE_STYLE_REGISTRY } from "@/lib/unicode/registry";
import type { UnicodeStyleDefinition } from "@/types/generator";
import type { GamingCategory, GeneratedUsername } from "@/types/tools";

export const GAMING_CATEGORIES: GamingCategory[] = [
  "Minimal",
  "Dark",
  "Futuristic",
  "Gothic",
  "Competitive",
  "Aesthetic",
];

export const SAMPLE_BASE_NAMES: string[] = [
  "Vortex",
  "Kael",
  "Cipher",
  "Vesper",
  "Nyx",
  "Orion",
  "Solstice",
  "Zephyr",
  "Kairo",
  "Aether",
];

interface CategoryThemeConfig {
  prefixes: string[];
  suffixes: string[];
  separators: string[];
  frames: Array<[string, string]>;
  styleIds: string[];
}

const CATEGORY_THEMES: Record<GamingCategory, CategoryThemeConfig> = {
  Minimal: {
    prefixes: ["", "i", "im", "the", "pure", "only"],
    suffixes: ["", "x", "HQ", "01", "v2", "exe"],
    separators: [".", "_", "·", ""],
    frames: [
      ["", ""],
      ["[", "]"],
      ["· ", " ·"],
    ],
    styleIds: ["small-caps-uniform", "sans-mathematical", "bold-sans", "monospace-code"],
  },
  Dark: {
    prefixes: ["void", "noct", "grim", "ash", "shade", "null"],
    suffixes: ["born", "veil", "x", "66", "hex", "mourne"],
    separators: ["_", "×", "·", "//"],
    frames: [
      ["† ", " †"],
      ["☾ ", " ☽"],
      ["【", "】"],
      ["", ""],
    ],
    styleIds: ["gothic-fraktur", "gothic-bold", "bold-serif", "italic-serif"],
  },
  Futuristic: {
    prefixes: ["neo", "cyber", "syn", "qx", "hyper", "arc"],
    suffixes: ["OS", "99", "AI", "0X", "v4", "prime"],
    separators: ["//", "_", "-", "::"],
    frames: [
      ["◈ ", " ◈"],
      ["[ ", " ]"],
      ["⟨", "⟩"],
      ["", ""],
    ],
    styleIds: ["monospace-code", "monospace-fullwidth", "double-struck", "bold-italic-sans"],
  },
  Gothic: {
    prefixes: ["lord", "saint", "seraph", "vesper", "raven", "dusk"],
    suffixes: ["crest", "thorne", "vale", "ix", "heir", "crow"],
    separators: ["·", "—", "_", "."],
    frames: [
      ["✠ ", " ✠"],
      ["『", "』"],
      ["【", "】"],
      ["— ", " —"],
    ],
    styleIds: ["gothic-bold", "gothic-fraktur", "bold-serif", "script-bold"],
  },
  Competitive: {
    prefixes: ["pro", "clutch", "aim", "px", "ace", "peak"],
    suffixes: ["GG", "FPS", "TTV", "OP", "77", "pro"],
    separators: ["_", ".", "×", "|"],
    frames: [
      ["⚡ ", " ⚡"],
      ["[", "]"],
      ["▸ ", " ◂"],
      ["", ""],
    ],
    styleIds: ["bold-sans", "bold-italic-sans", "squared-filled", "bubble-filled"],
  },
  Aesthetic: {
    prefixes: ["luna", "velvet", "sol", "iris", "muse", "silk"],
    suffixes: ["ly", "ia", "bloom", "mist", "sky", "era"],
    separators: ["·", " ", ".", "—"],
    frames: [
      ["✦ ", " ✦"],
      ["「", "」"],
      ["✧ ", " ✧"],
      ["♡ ", " ♡"],
    ],
    styleIds: ["italic-serif", "script-regular", "small-caps-uniform", "bubble-outline"],
  },
};

function getStyleById(id: string): UnicodeStyleDefinition | undefined {
  return UNICODE_STYLE_REGISTRY.find((style) => style.id === id);
}

function seededPick<T>(items: T[], seed: number, offset: number): T {
  const index = Math.abs(seed * 31 + offset * 17) % items.length;
  return items[index];
}

export interface UsernameGeneratorOptions {
  baseName: string;
  category: "All" | GamingCategory;
  includePrefixes: boolean;
  includeSuffixes: boolean;
  includeSeparators: boolean;
  includeSymbols: boolean;
  useUnicodeTransforms: boolean;
  seed: number;
}

export function generateGamingUsernames(
  options: UsernameGeneratorOptions
): GeneratedUsername[] {
  const trimmed = options.baseName.trim();
  if (trimmed.length === 0) {
    return [];
  }

  const targetCategories: GamingCategory[] =
    options.category === "All" ? GAMING_CATEGORIES : [options.category];

  const perCategoryCount = options.category === "All" ? 3 : 12;
  const results: GeneratedUsername[] = [];
  const seenValues = new Set<string>();

  targetCategories.forEach((category, catIdx) => {
    const theme = CATEGORY_THEMES[category];

    for (let i = 0; i < perCategoryCount; i += 1) {
      const stepSeed = options.seed + catIdx * 13 + i * 7;

      const prefix =
        options.includePrefixes && (i % 2 === 0 || !options.includeSuffixes)
          ? seededPick(theme.prefixes, stepSeed, 1)
          : "";
      const suffix =
        options.includeSuffixes && (i % 2 === 1 || !options.includePrefixes)
          ? seededPick(theme.suffixes, stepSeed, 2)
          : "";
      const separator = options.includeSeparators
        ? seededPick(theme.separators, stepSeed, 3)
        : "";
      const frame = options.includeSymbols
        ? seededPick(theme.frames, stepSeed, 4)
        : (["", ""] as [string, string]);

      const parts: string[] = [];
      if (prefix) parts.push(prefix);
      parts.push(trimmed);
      if (suffix) parts.push(suffix);

      const coreName =
        parts.length > 1 ? parts.join(separator || "") : trimmed;

      let styleName = "Plain";
      let styledCore = coreName;

      if (options.useUnicodeTransforms) {
        const styleId = seededPick(theme.styleIds, stepSeed, 5);
        const styleDef = getStyleById(styleId);
        if (styleDef) {
          styledCore = styleDef.transform(coreName);
          styleName = styleDef.name;
        }
      }

      const finalValue = `${frame[0]}${styledCore}${frame[1]}`;

      if (!seenValues.has(finalValue)) {
        seenValues.add(finalValue);
        const patternParts = [
          prefix ? "Prefix" : null,
          suffix ? "Suffix" : null,
          frame[0] ? "Symbols" : null,
        ].filter(Boolean);

        results.push({
          id: `${category.toLowerCase()}-${i}-${stepSeed}`,
          value: finalValue,
          category,
          patternLabel:
            patternParts.length > 0 ? patternParts.join(" + ") : "Direct",
          styleName,
        });
      }
    }
  });

  return results;
}

export function pickRandomSampleBaseName(exclude?: string): string {
  const pool = exclude
    ? SAMPLE_BASE_NAMES.filter((name) => name !== exclude)
    : SAMPLE_BASE_NAMES;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? SAMPLE_BASE_NAMES[0];
}
