import {
  isControlWhitespace,
  isEmojiGrapheme,
  isStandaloneCombiningMark,
  isWhitespaceGrapheme,
  splitGraphemes,
} from "@/lib/unicode/grapheme";
import { UPSIDE_DOWN_MAP, type OffsetTransformConfig } from "@/lib/unicode/maps";
import type { TextTransformFn } from "@/types/generator";

/**
 * Maps ASCII letters and digits to Unicode offset blocks while preserving
 * emojis, accented letters, punctuation, whitespace, and non-BMP characters.
 */
export function createOffsetTransform(
  config: OffsetTransformConfig
): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    let output = "";

    for (const codePointChar of input) {
      const exception = config.exceptions?.[codePointChar];
      if (exception !== undefined) {
        output += exception;
        continue;
      }

      const code = codePointChar.codePointAt(0);
      if (code === undefined) {
        continue;
      }

      if (code >= 65 && code <= 90) {
        output += String.fromCodePoint(config.upperStart + (code - 65));
      } else if (code >= 97 && code <= 122) {
        const base = config.lowercaseUsesUpper
          ? config.upperStart
          : config.lowerStart;
        output += String.fromCodePoint(base + (code - 97));
      } else if (
        config.digitStart !== undefined &&
        code >= 48 &&
        code <= 57
      ) {
        output += String.fromCodePoint(config.digitStart + (code - 48));
      } else {
        output += codePointChar;
      }
    }

    return output;
  };
}

/**
 * Maps code points via an explicit character dictionary, leaving unsupported
 * characters (emojis, accents, punctuation, etc.) completely untouched.
 */
export function createMapTransform(
  charMap: Record<string, string>
): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    let output = "";

    for (const codePointChar of input) {
      output += charMap[codePointChar] ?? codePointChar;
    }

    return output;
  };
}

/**
 * Converts printable ASCII (U+0021..U+007E) into Fullwidth forms (U+FF01..U+FF5E),
 * preserving newlines, emojis, and unsupported Unicode code points safely.
 */
export function toFullwidth(input: string): string {
  if (input.length === 0) {
    return "";
  }

  let output = "";

  for (const codePointChar of input) {
    const code = codePointChar.codePointAt(0);
    if (code !== undefined && code >= 0x21 && code <= 0x7e) {
      output += String.fromCodePoint(code + 0xfee0);
    } else {
      output += codePointChar;
    }
  }

  return output;
}

interface CombiningOptions {
  /** Whether spaces receive the combining mark (defaults to false so words stay legible). */
  applyToSpaces?: boolean;
}

/**
 * Attaches a combining diacritic mark safely to each non-emoji, non-control grapheme cluster.
 */
export function createCombiningTransform(
  combiningMark: string,
  options: CombiningOptions = {}
): TextTransformFn {
  const { applyToSpaces = false } = options;

  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    return splitGraphemes(input)
      .map((grapheme) => {
        if (isControlWhitespace(grapheme) || isEmojiGrapheme(grapheme)) {
          return grapheme;
        }
        if (isStandaloneCombiningMark(grapheme)) {
          return grapheme;
        }
        if (!applyToSpaces && isWhitespaceGrapheme(grapheme)) {
          return grapheme;
        }
        return `${grapheme}${combiningMark}`;
      })
      .join("");
  };
}

/**
 * Flips characters using upside-down Unicode glyphs; optionally reverses grapheme order
 * per line so multi-line text remains structured while reading inverted.
 */
export function createUpsideDownTransform(reverseOrder: boolean): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    return input
      .split("\n")
      .map((line) => {
        const mapped = splitGraphemes(line).map((grapheme) => {
          if (isEmojiGrapheme(grapheme)) {
            return grapheme;
          }
          // Map single code points if present; keep multi-codepoint accented graphemes intact.
          const points = Array.from(grapheme);
          if (points.length === 1) {
            return UPSIDE_DOWN_MAP[points[0]] ?? grapheme;
          }
          return grapheme;
        });

        return (reverseOrder ? mapped.reverse() : mapped).join("");
      })
      .join("\n");
  };
}

/**
 * Reverses text safely at the grapheme-cluster level without breaking emojis or surrogate pairs.
 */
export function createReverseTransform(
  mode: "full" | "words" | "per-word"
): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    if (mode === "full") {
      return input
        .split("\n")
        .map((line) => splitGraphemes(line).reverse().join(""))
        .join("\n");
    }

    if (mode === "words") {
      return input
        .split("\n")
        .map((line) =>
          line
            .split(/(\s+)/)
            .reverse()
            .join("")
        )
        .join("\n");
    }

    return input
      .split("\n")
      .map((line) =>
        line
          .split(/(\s+)/)
          .map((token) =>
            isWhitespaceGrapheme(token)
              ? token
              : splitGraphemes(token).reverse().join("")
          )
          .join("")
      )
      .join("\n");
  };
}

/**
 * Inserts a separator between non-whitespace graphemes on each line.
 */
export function createSpacedTransform(
  separator: string,
  innerTransform?: TextTransformFn
): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    const prepared = innerTransform ? innerTransform(input) : input;

    return prepared
      .split("\n")
      .map((line) => {
        const graphemes = splitGraphemes(line);
        if (graphemes.length <= 1) {
          return line;
        }
        if (separator === " ") {
          return graphemes
            .map((g) => (g === " " ? "  " : g))
            .join(" ");
        }
        return graphemes
          .reduce<string[]>((acc, grapheme, index) => {
            if (index > 0) {
              const prev = graphemes[index - 1];
              if (!isWhitespaceGrapheme(prev) && !isWhitespaceGrapheme(grapheme)) {
                acc.push(separator);
              }
            }
            acc.push(grapheme);
            return acc;
          }, [])
          .join("");
      })
      .join("\n");
  };
}

/**
 * Wraps non-empty text in decorative delimiters while keeping empty input empty.
 */
export function createWrappedTransform(
  prefix: string,
  suffix: string,
  innerTransform?: TextTransformFn
): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    const transformed = innerTransform ? innerTransform(input) : input;
    if (transformed.trim().length === 0) {
      return transformed;
    }

    return `${prefix}${transformed}${suffix}`;
  };
}

/**
 * Composes multiple pure string transforms left-to-right.
 */
export function composeTransforms(
  ...transforms: TextTransformFn[]
): TextTransformFn {
  return (input: string): string => {
    if (input.length === 0) {
      return "";
    }

    return transforms.reduce((acc, fn) => fn(acc), input);
  };
}
