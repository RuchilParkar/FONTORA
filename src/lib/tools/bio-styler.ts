import { countUnicodeCharacters } from "@/lib/unicode/grapheme";
import { UNICODE_STYLE_REGISTRY } from "@/lib/unicode/registry";
import type { UnicodeStyleDefinition } from "@/types/generator";
import type { BioPlatformPreset, BioTemplate } from "@/types/tools";

export const DEFAULT_BIO_HANDLE = "yourhandle";
export const DEFAULT_BIO_NAME = "Alex Rivera";

export const DEFAULT_BIO_TEXT =
  "𝐄𝐝𝐢𝐭𝐨𝐫𝐢𝐚𝐥 𝐃𝐞𝐬𝐢𝐠𝐧𝐞𝐫 & 𝐓𝐲𝐩𝐞 𝐂𝐫𝐚𝐟𝐭\n✦ Quiet interfaces & digital stationery\n→ New essays every Sunday\n↗ fontora.studio";

export const BIO_PLATFORM_PRESETS: BioPlatformPreset[] = [
  { id: "instagram", label: "Instagram", limit: 150 },
  { id: "threads", label: "Threads", limit: 150 },
  { id: "x", label: "X / Twitter", limit: 160 },
  { id: "linkedin", label: "LinkedIn", limit: 220 },
];

export const BIO_DECORATIVE_SYMBOLS: string[] = [
  "✦",
  "✧",
  "·",
  "•",
  "—",
  "◈",
  "「",
  "」",
  "『",
  "』",
  "→",
  "↗",
  "♥",
  "☾",
  "☼",
  "✎",
  "♫",
  "☕",
];

const CURATED_BIO_STYLE_IDS = [
  "bold-serif",
  "bold-sans",
  "italic-serif",
  "italic-sans",
  "small-caps-uniform",
  "script-regular",
  "monospace-code",
  "gothic-fraktur",
];

export const BIO_UNICODE_STYLES: UnicodeStyleDefinition[] =
  CURATED_BIO_STYLE_IDS.map((id) =>
    UNICODE_STYLE_REGISTRY.find((style) => style.id === id)
  ).filter((style): style is UnicodeStyleDefinition => style !== undefined);

export const BIO_TEMPLATES: BioTemplate[] = [
  {
    id: "editorial-designer",
    name: "Editorial Designer",
    role: "Design & Typography",
    content:
      "𝐄𝐝𝐢𝐭𝐨𝐫𝐢𝐚𝐥 𝐃𝐞𝐬𝐢𝐠𝐧𝐞𝐫 & 𝐓𝐲𝐩𝐞 𝐂𝐫𝐚𝐟𝐭\n✦ Quiet interfaces & digital stationery\n→ New essays every Sunday\n↗ fontora.studio",
  },
  {
    id: "minimal-creator",
    name: "Minimal Creator",
    role: "Clean & Brief",
    content:
      "ᴀʟᴇx · ᴄʀᴇᴀᴛɪᴠᴇ ᴅɪʀᴇᴄᴛᴏʀ\n— Visual systems & print notes\n☾ Based in Lisbon",
  },
  {
    id: "developer-maker",
    name: "Developer & Maker",
    role: "Engineering",
    content:
      "𝙱𝚞𝚒𝚕𝚍𝚒𝚗𝚐 𝚝𝚑𝚘𝚞𝚐𝚑𝚝𝚏𝚞𝚕 𝚠𝚎𝚋 𝚝𝚘𝚘𝚕𝚜\n· TypeScript / Next.js / Design Systems\n↗ Latest release below",
  },
  {
    id: "photographer",
    name: "Film Photographer",
    role: "Visual Arts",
    content:
      "𝐹𝑖𝑙𝑚 & 𝑁𝑎𝑡𝑢𝑟𝑎𝑙 𝐿𝑖𝑔ℎ𝑡\n◈ 35mm portraits & quiet architecture\n✎ Bookings: studio@example.com",
  },
  {
    id: "writer-newsletter",
    name: "Writer & Essays",
    role: "Publishing",
    content:
      "「 Notes on craft & attention 」\n• Author of Quiet Systems\n→ Weekly reading list",
  },
  {
    id: "studio-brand",
    name: "Boutique Studio",
    role: "Brand Identity",
    content:
      "𝐅𝐎𝐍𝐓𝐎𝐑𝐀 𝐒𝐓𝐔𝐃𝐈𝐎\nTypographic direction for calm brands\n✦ Commissions open Q2\n↗ portfolio.example",
  },
];

export function applyBioUnicodeTransform(
  text: string,
  selectionStart: number,
  selectionEnd: number,
  styleId: string
): {
  nextText: string;
  nextSelectionStart: number;
  nextSelectionEnd: number;
  appliedToSelection: boolean;
} {
  const style = BIO_UNICODE_STYLES.find((entry) => entry.id === styleId);
  if (!style || text.length === 0) {
    return {
      nextText: text,
      nextSelectionStart: selectionStart,
      nextSelectionEnd: selectionEnd,
      appliedToSelection: false,
    };
  }

  const hasSelection = selectionEnd > selectionStart;
  if (hasSelection) {
    const before = text.slice(0, selectionStart);
    const target = text.slice(selectionStart, selectionEnd);
    const after = text.slice(selectionEnd);
    const transformed = style.transform(target);
    return {
      nextText: `${before}${transformed}${after}`,
      nextSelectionStart: selectionStart,
      nextSelectionEnd: selectionStart + transformed.length,
      appliedToSelection: true,
    };
  }

  const transformedAll = style.transform(text);
  return {
    nextText: transformedAll,
    nextSelectionStart: 0,
    nextSelectionEnd: transformedAll.length,
    appliedToSelection: false,
  };
}

export function insertBioSymbol(
  text: string,
  selectionStart: number,
  selectionEnd: number,
  symbol: string
): {
  nextText: string;
  nextCaretPos: number;
} {
  const safeStart = Math.max(0, Math.min(selectionStart, text.length));
  const safeEnd = Math.max(safeStart, Math.min(selectionEnd, text.length));
  const before = text.slice(0, safeStart);
  const after = text.slice(safeEnd);
  const nextText = `${before}${symbol}${after}`;
  return {
    nextText,
    nextCaretPos: safeStart + symbol.length,
  };
}

export function getBioLengthStats(
  text: string,
  limit: number
): {
  count: number;
  remaining: number;
  isOverLimit: boolean;
} {
  const { graphemes } = countUnicodeCharacters(text);
  const safeLimit = Math.max(1, limit);
  const remaining = safeLimit - graphemes;
  return {
    count: graphemes,
    remaining,
    isOverLimit: remaining < 0,
  };
}
