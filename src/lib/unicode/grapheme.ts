const PICTOGRAPHIC_REGEX = /\p{Extended_Pictographic}/u;
const COMBINING_MARK_ONLY_REGEX = /^\p{M}+$/u;
const WHITESPACE_ONLY_REGEX = /^\s+$/u;
const NEWLINE_OR_CONTROL_REGEX = /^[\r\n\t]$/u;

const graphemeSegmenter =
  typeof Intl !== "undefined" && typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

/**
 * Splits a string into user-perceived grapheme clusters so multi-codepoint
 * emojis (e.g. ZWJ families, flag pairs) and combining sequences are never torn apart.
 */
export function splitGraphemes(text: string): string[] {
  if (text.length === 0) {
    return [];
  }

  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(text), (part) => part.segment);
  }

  // Fallback: Array.from iterates by Unicode code point (never splits UTF-16 surrogates).
  return Array.from(text);
}

/**
 * Counts both user-perceived grapheme clusters and raw Unicode code points.
 */
export function countUnicodeCharacters(text: string): {
  graphemes: number;
  codePoints: number;
} {
  if (text.length === 0) {
    return { graphemes: 0, codePoints: 0 };
  }

  return {
    graphemes: splitGraphemes(text).length,
    codePoints: Array.from(text).length,
  };
}

/**
 * Returns true if a grapheme represents an emoji or pictographic sequence
 * that should pass through untouched by combining diacritics.
 */
export function isEmojiGrapheme(grapheme: string): boolean {
  return PICTOGRAPHIC_REGEX.test(grapheme);
}

export function isControlWhitespace(grapheme: string): boolean {
  return NEWLINE_OR_CONTROL_REGEX.test(grapheme);
}

export function isWhitespaceGrapheme(grapheme: string): boolean {
  return WHITESPACE_ONLY_REGEX.test(grapheme);
}

export function isStandaloneCombiningMark(grapheme: string): boolean {
  return COMBINING_MARK_ONLY_REGEX.test(grapheme);
}
