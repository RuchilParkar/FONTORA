import type {
  SpecimenFamilyId,
  SpecimenFamilyOption,
  UnicodePreviewResult,
  UnicodePreviewStyleId,
} from "@/types/typography";

export const DEFAULT_PREVIEW_TEXT = "Make every word feel different.";

export const SAMPLE_PREVIEW_PHRASES: string[] = [
  "Make every word feel different.",
  "Editorial craft in quiet ink.",
  "Typography shapes how ideas land.",
];

export const SPECIMEN_FAMILIES: SpecimenFamilyOption[] = [
  {
    id: "serif",
    label: "Editorial Serif",
    classification: "Newsreader · Transitional Serif",
    cssVariableClass: "font-serif",
    specimenNote: "High optical warmth for headlines and long-form prose",
  },
  {
    id: "sans",
    label: "Clean Sans",
    classification: "DM Sans · Geometric Grotesque",
    cssVariableClass: "font-sans",
    specimenNote: "Open apertures and even rhythm for modern interfaces",
  },
  {
    id: "mono",
    label: "Technical Mono",
    classification: "JetBrains Mono · Fixed-Width",
    cssVariableClass: "font-mono",
    specimenNote: "Tabular discipline for code, specs, and metadata",
  },
];

const SMALL_CAPS_MAP: Record<string, string> = {
  a: "ᴀ",
  b: "ʙ",
  c: "ᴄ",
  d: "ᴅ",
  e: "ᴇ",
  f: "ꜰ",
  g: "ɢ",
  h: "ʜ",
  i: "ɪ",
  j: "ᴊ",
  k: "ᴋ",
  l: "ʟ",
  m: "ᴍ",
  n: "ɴ",
  o: "ᴏ",
  p: "ᴘ",
  q: "ǫ",
  r: "ʀ",
  s: "ꜱ",
  t: "ᴛ",
  u: "ᴜ",
  v: "ᴠ",
  w: "ᴡ",
  x: "x",
  y: "ʏ",
  z: "ᴢ",
};

interface UnicodeOffsetConfig {
  upperStart: number;
  lowerStart: number;
  digitStart?: number;
  exceptions?: Record<string, string>;
}

const UNICODE_OFFSETS: Record<
  Exclude<UnicodePreviewStyleId, "small-caps">,
  UnicodeOffsetConfig
> = {
  "serif-bold": {
    upperStart: 0x1d400,
    lowerStart: 0x1d41a,
    digitStart: 0x1d7ce,
  },
  "serif-italic": {
    upperStart: 0x1d434,
    lowerStart: 0x1d44e,
    exceptions: { h: "\u210e" },
  },
  "sans-bold": {
    upperStart: 0x1d5d4,
    lowerStart: 0x1d5ee,
    digitStart: 0x1d7ec,
  },
  monospace: {
    upperStart: 0x1d670,
    lowerStart: 0x1d68a,
    digitStart: 0x1d7f6,
  },
};

function mapWithOffsets(text: string, config: UnicodeOffsetConfig): string {
  let result = "";

  for (const char of text) {
    if (config.exceptions?.[char]) {
      result += config.exceptions[char];
      continue;
    }

    const code = char.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      result += String.fromCodePoint(config.upperStart + (code - 65));
    } else if (code >= 97 && code <= 122) {
      result += String.fromCodePoint(config.lowerStart + (code - 97));
    } else if (config.digitStart !== undefined && code >= 48 && code <= 57) {
      result += String.fromCodePoint(config.digitStart + (code - 48));
    } else {
      result += char;
    }
  }

  return result;
}

function mapSmallCaps(text: string): string {
  let result = "";
  for (const char of text) {
    const mapped = SMALL_CAPS_MAP[char];
    result += mapped ?? char;
  }
  return result;
}

export function transformUnicodePreview(
  input: string,
  styleId: UnicodePreviewStyleId
): string {
  const source = input.trim().length > 0 ? input : DEFAULT_PREVIEW_TEXT;

  if (styleId === "small-caps") {
    return mapSmallCaps(source);
  }

  return mapWithOffsets(source, UNICODE_OFFSETS[styleId]);
}

const PREVIEW_STYLE_META: Array<{
  id: UnicodePreviewStyleId;
  label: string;
  tag: string;
}> = [
  { id: "serif-bold", label: "Serif Bold", tag: "U+1D400" },
  { id: "serif-italic", label: "Serif Italic", tag: "U+1D434" },
  { id: "sans-bold", label: "Sans Bold", tag: "U+1D5D4" },
  { id: "monospace", label: "Monospace", tag: "U+1D670" },
  { id: "small-caps", label: "Small Caps", tag: "Latin Ext" },
];

export function buildUnicodePreviewList(input: string): UnicodePreviewResult[] {
  return PREVIEW_STYLE_META.map((meta) => ({
    id: meta.id,
    label: meta.label,
    tag: meta.tag,
    output: transformUnicodePreview(input, meta.id),
  }));
}

export function getSpecimenFamily(id: SpecimenFamilyId): SpecimenFamilyOption {
  return (
    SPECIMEN_FAMILIES.find((family) => family.id === id) ?? SPECIMEN_FAMILIES[0]
  );
}
