import {
  MATHEMATICAL_CONFIGS,
  SMALL_CAPS_LOWER_MAP,
  SMALL_CAPS_UNIFORM_MAP,
  SUPERSCRIPT_MAP,
} from "@/lib/unicode/maps";
import {
  composeTransforms,
  createCombiningTransform,
  createMapTransform,
  createOffsetTransform,
  createReverseTransform,
  createSpacedTransform,
  createUpsideDownTransform,
  createWrappedTransform,
  toFullwidth,
} from "@/lib/unicode/transforms";
import type {
  CategoryFilter,
  TransformedStyleItem,
  UnicodeCategory,
  UnicodeStyleDefinition,
} from "@/types/generator";

const toBoldSerif = createOffsetTransform(MATHEMATICAL_CONFIGS.boldSerif);
const toItalicSerif = createOffsetTransform(MATHEMATICAL_CONFIGS.italicSerif);
const toBoldItalicSerif = createOffsetTransform(
  MATHEMATICAL_CONFIGS.boldItalicSerif
);
const toScript = createOffsetTransform(MATHEMATICAL_CONFIGS.script);
const toBoldScript = createOffsetTransform(MATHEMATICAL_CONFIGS.boldScript);
const toFraktur = createOffsetTransform(MATHEMATICAL_CONFIGS.fraktur);
const toBoldFraktur = createOffsetTransform(MATHEMATICAL_CONFIGS.boldFraktur);
const toDoubleStruck = createOffsetTransform(MATHEMATICAL_CONFIGS.doubleStruck);
const toSans = createOffsetTransform(MATHEMATICAL_CONFIGS.sans);
const toSansBold = createOffsetTransform(MATHEMATICAL_CONFIGS.sansBold);
const toSansItalic = createOffsetTransform(MATHEMATICAL_CONFIGS.sansItalic);
const toSansBoldItalic = createOffsetTransform(
  MATHEMATICAL_CONFIGS.sansBoldItalic
);
const toMonospace = createOffsetTransform(MATHEMATICAL_CONFIGS.monospace);
const toBubbleOutline = createOffsetTransform(
  MATHEMATICAL_CONFIGS.bubbleOutline
);
const toBubbleFilled = createOffsetTransform(MATHEMATICAL_CONFIGS.bubbleFilled);
const toSquaredOutline = createOffsetTransform(
  MATHEMATICAL_CONFIGS.squaredOutline
);
const toSquaredFilled = createOffsetTransform(
  MATHEMATICAL_CONFIGS.squaredFilled
);
const toParenthesized = createOffsetTransform(
  MATHEMATICAL_CONFIGS.parenthesized
);
const toSmallCapsClassic = createMapTransform(SMALL_CAPS_LOWER_MAP);
const toSmallCapsUniform = createMapTransform(SMALL_CAPS_UNIFORM_MAP);
const toSuperscript = createMapTransform(SUPERSCRIPT_MAP);

const SPECIMEN_WORD = "Fontora";

function defineStyle(
  entry: Omit<UnicodeStyleDefinition, "specimen">
): UnicodeStyleDefinition {
  return {
    ...entry,
    specimen: entry.transform(SPECIMEN_WORD),
  };
}

export const UNICODE_CATEGORIES: UnicodeCategory[] = [
  "Bold",
  "Italic",
  "Script",
  "Gothic",
  "Double-struck",
  "Monospace",
  "Bubble",
  "Squared",
  "Small caps",
  "Upside down",
  "Reversed",
  "Strikethrough",
  "Underline",
  "Decorative",
];

export const UNICODE_STYLE_REGISTRY: UnicodeStyleDefinition[] = [
  // Bold (5)
  defineStyle({
    id: "bold-serif",
    name: "Bold Serif",
    category: "Bold",
    description: "Strong mathematical serif weights with numerals.",
    tags: ["serif", "heavy", "editorial", "numbers"],
    transform: toBoldSerif,
  }),
  defineStyle({
    id: "bold-sans",
    name: "Bold Sans",
    category: "Bold",
    description: "Clean modern grotesque bold with crisp numerals.",
    tags: ["sans", "modern", "ui", "numbers"],
    transform: toSansBold,
  }),
  defineStyle({
    id: "bold-italic-serif",
    name: "Bold Italic Serif",
    category: "Bold",
    description: "Dynamic slanted serif weight for expressive emphasis.",
    tags: ["serif", "italic", "slanted", "emphasis"],
    transform: toBoldItalicSerif,
  }),
  defineStyle({
    id: "bold-italic-sans",
    name: "Bold Italic Sans",
    category: "Bold",
    description: "Forward-leaning sans-serif bold for energetic titles.",
    tags: ["sans", "italic", "slanted", "title"],
    transform: toSansBoldItalic,
  }),
  defineStyle({
    id: "bold-serif-spaced",
    name: "Wide Bold Serif",
    category: "Bold",
    description: "Airy letter-spaced bold serif for short headers.",
    tags: ["serif", "spaced", "tracking", "header"],
    transform: createSpacedTransform(" ", toBoldSerif),
  }),

  // Italic (4)
  defineStyle({
    id: "italic-serif",
    name: "Italic Serif",
    category: "Italic",
    description: "Classical mathematical italic with literary poise.",
    tags: ["serif", "editorial", "literary", "slanted"],
    transform: toItalicSerif,
  }),
  defineStyle({
    id: "italic-sans",
    name: "Italic Sans",
    category: "Italic",
    description: "Minimalist angled sans-serif glyphs.",
    tags: ["sans", "clean", "minimal", "slanted"],
    transform: toSansItalic,
  }),
  defineStyle({
    id: "italic-serif-spaced",
    name: "Spaced Italic Serif",
    category: "Italic",
    description: "Wide-tracked italic serif for quiet subheadings.",
    tags: ["serif", "spaced", "subhead", "editorial"],
    transform: createSpacedTransform(" ", toItalicSerif),
  }),
  defineStyle({
    id: "italic-framed",
    name: "Parenthesized Italic",
    category: "Italic",
    description: "Soft italic serif enclosed in clean parentheses.",
    tags: ["italic", "aside", "caption", "framed"],
    transform: createWrappedTransform("(", ")", toItalicSerif),
  }),

  // Script (4)
  defineStyle({
    id: "script-regular",
    name: "Calligraphic Script",
    category: "Script",
    description: "Flowing handwritten mathematical script forms.",
    tags: ["cursive", "handwritten", "elegant", "signature"],
    transform: toScript,
  }),
  defineStyle({
    id: "script-bold",
    name: "Bold Script",
    category: "Script",
    description: "High-contrast brush-like bold calligraphy.",
    tags: ["cursive", "bold", "brush", "expressive"],
    transform: toBoldScript,
  }),
  defineStyle({
    id: "script-spaced",
    name: "Airy Script",
    category: "Script",
    description: "Letter-spaced calligraphic script for signatures.",
    tags: ["cursive", "spaced", "signature"],
    transform: createSpacedTransform(" ", toScript),
  }),
  defineStyle({
    id: "script-flourish",
    name: "Flourished Bold Script",
    category: "Script",
    description: "Bold script framed with restrained four-point stars.",
    tags: ["cursive", "ornament", "star", "decorative"],
    transform: createWrappedTransform("✧ ", " ✧", toBoldScript),
  }),

  // Gothic (4)
  defineStyle({
    id: "gothic-fraktur",
    name: "Classic Fraktur",
    category: "Gothic",
    description: "Traditional blackletter Fraktur letterforms.",
    tags: ["blackletter", "medieval", "vintage", "editorial"],
    transform: toFraktur,
  }),
  defineStyle({
    id: "gothic-bold",
    name: "Bold Fraktur",
    category: "Gothic",
    description: "Dense heavy blackletter for dramatic mastheads.",
    tags: ["blackletter", "heavy", "masthead", "bold"],
    transform: toBoldFraktur,
  }),
  defineStyle({
    id: "gothic-spaced",
    name: "Spaced Bold Fraktur",
    category: "Gothic",
    description: "Expanded blackletter rhythm for display titles.",
    tags: ["blackletter", "spaced", "display"],
    transform: createSpacedTransform(" ", toBoldFraktur),
  }),
  defineStyle({
    id: "gothic-framed",
    name: "Framed Fraktur",
    category: "Gothic",
    description: "Classic Fraktur set inside lenticular brackets.",
    tags: ["blackletter", "brackets", "framed"],
    transform: createWrappedTransform("【", "】", toFraktur),
  }),

  // Double-struck (3)
  defineStyle({
    id: "double-struck",
    name: "Double-Struck",
    category: "Double-struck",
    description: "Blackboard bold glyphs with open inline strokes.",
    tags: ["blackboard", "math", "outline", "numbers"],
    transform: toDoubleStruck,
  }),
  defineStyle({
    id: "double-struck-spaced",
    name: "Spaced Double-Struck",
    category: "Double-struck",
    description: "Open-tracked blackboard bold for crisp badges.",
    tags: ["blackboard", "spaced", "outline"],
    transform: createSpacedTransform(" ", toDoubleStruck),
  }),
  defineStyle({
    id: "double-struck-brackets",
    name: "Bracketed Double-Struck",
    category: "Double-struck",
    description: "Blackboard bold framed with double corner brackets.",
    tags: ["blackboard", "brackets", "framed"],
    transform: createWrappedTransform("『", "』", toDoubleStruck),
  }),

  // Monospace (4)
  defineStyle({
    id: "monospace-code",
    name: "Technical Monospace",
    category: "Monospace",
    description: "Fixed-width mathematical monospace with numerals.",
    tags: ["code", "fixed-width", "terminal", "numbers"],
    transform: toMonospace,
  }),
  defineStyle({
    id: "monospace-fullwidth",
    name: "Fullwidth Proportional",
    category: "Monospace",
    description: "Wide East-Asian fullwidth ASCII blocks and punctuation.",
    tags: ["wide", "retro", "vapor", "punctuation"],
    transform: toFullwidth,
  }),
  defineStyle({
    id: "monospace-brackets",
    name: "Bracketed Code",
    category: "Monospace",
    description: "Monospace output wrapped inside square code brackets.",
    tags: ["code", "brackets", "tag"],
    transform: createWrappedTransform("[ ", " ]", toMonospace),
  }),
  defineStyle({
    id: "sans-mathematical",
    name: "Clean Mathematical Sans",
    category: "Monospace",
    description: "Neutral upright mathematical sans-serif characters.",
    tags: ["sans", "clean", "upright", "numbers"],
    transform: toSans,
  }),

  // Bubble (5)
  defineStyle({
    id: "bubble-outline",
    name: "Circled Outline",
    category: "Bubble",
    description: "Individual letters and digits enclosed in light rings.",
    tags: ["circle", "enclosed", "badge", "numbers"],
    transform: toBubbleOutline,
  }),
  defineStyle({
    id: "bubble-filled",
    name: "Circled Filled",
    category: "Bubble",
    description: "High-contrast dark negative circles for uppercase emphasis.",
    tags: ["circle", "dark", "negative", "numbers"],
    transform: toBubbleFilled,
  }),
  defineStyle({
    id: "bubble-parenthesized",
    name: "Parenthesized Glyphs",
    category: "Bubble",
    description: "Compact characters nested inside single-glyph parentheses.",
    tags: ["parentheses", "enclosed", "compact", "numbers"],
    transform: toParenthesized,
  }),
  defineStyle({
    id: "bubble-outline-spaced",
    name: "Spaced Circles",
    category: "Bubble",
    description: "Light circled glyphs separated with breathing room.",
    tags: ["circle", "spaced", "badge"],
    transform: createSpacedTransform(" ", toBubbleOutline),
  }),
  defineStyle({
    id: "bubble-filled-spaced",
    name: "Spaced Filled Circles",
    category: "Bubble",
    description: "Dark negative circles spaced cleanly for headers.",
    tags: ["circle", "dark", "spaced"],
    transform: createSpacedTransform(" ", toBubbleFilled),
  }),

  // Squared (4)
  defineStyle({
    id: "squared-outline",
    name: "Squared Outline",
    category: "Squared",
    description: "Boxed uppercase letters with crisp square outlines.",
    tags: ["box", "square", "block", "caps"],
    transform: toSquaredOutline,
  }),
  defineStyle({
    id: "squared-filled",
    name: "Squared Solid",
    category: "Squared",
    description: "Negative solid square letter tiles.",
    tags: ["box", "solid", "tile", "caps"],
    transform: toSquaredFilled,
  }),
  defineStyle({
    id: "squared-outline-spaced",
    name: "Spaced Squares",
    category: "Squared",
    description: "Outline letter blocks separated by clean spaces.",
    tags: ["box", "spaced", "tiles"],
    transform: createSpacedTransform(" ", toSquaredOutline),
  }),
  defineStyle({
    id: "squared-filled-spaced",
    name: "Spaced Solid Squares",
    category: "Squared",
    description: "Solid letter tiles separated for legible headlines.",
    tags: ["box", "solid", "spaced"],
    transform: createSpacedTransform(" ", toSquaredFilled),
  }),

  // Small caps (4)
  defineStyle({
    id: "small-caps-classic",
    name: "Classic Small Caps",
    category: "Small caps",
    description: "Preserves capitals while converting lowercase to small caps.",
    tags: ["editorial", "caps", "mixed-case"],
    transform: toSmallCapsClassic,
  }),
  defineStyle({
    id: "small-caps-uniform",
    name: "Uniform Small Caps",
    category: "Small caps",
    description: "Normalizes all A-Z letters into even small-cap height.",
    tags: ["editorial", "uniform", "caps"],
    transform: toSmallCapsUniform,
  }),
  defineStyle({
    id: "small-caps-tracked",
    name: "Tracked Small Caps",
    category: "Small caps",
    description: "Letter-spaced small caps for editorial labels.",
    tags: ["tracked", "spaced", "label"],
    transform: createSpacedTransform(" ", toSmallCapsUniform),
  }),
  defineStyle({
    id: "small-caps-superscript",
    name: "Superscript Mini",
    category: "Small caps",
    description: "Elevated miniature glyphs for subtle annotations.",
    tags: ["tiny", "mini", "superscript", "footnote"],
    transform: toSuperscript,
  }),

  // Upside down (3)
  defineStyle({
    id: "upside-down-flipped",
    name: "Upside Down",
    category: "Upside down",
    description: "Inverts glyphs and reverses line order to read upside down.",
    tags: ["flip", "inverted", "mirrored"],
    transform: createUpsideDownTransform(true),
  }),
  defineStyle({
    id: "upside-down-forward",
    name: "Inverted In-Place",
    category: "Upside down",
    description: "Flips glyphs vertically while keeping left-to-right order.",
    tags: ["flip", "inverted", "forward"],
    transform: createUpsideDownTransform(false),
  }),
  defineStyle({
    id: "upside-down-framed",
    name: "Framed Upside Down",
    category: "Upside down",
    description: "Upside-down text framed in crisp corner brackets.",
    tags: ["flip", "inverted", "brackets"],
    transform: createWrappedTransform(
      "「",
      "」",
      createUpsideDownTransform(true)
    ),
  }),

  // Reversed (3)
  defineStyle({
    id: "reversed-mirror",
    name: "Character Reversed",
    category: "Reversed",
    description: "Reverses grapheme order per line without splitting emojis.",
    tags: ["mirror", "backwards", "grapheme"],
    transform: createReverseTransform("full"),
  }),
  defineStyle({
    id: "reversed-words",
    name: "Word Order Reversed",
    category: "Reversed",
    description: "Reverses the sequence of words while keeping spelling intact.",
    tags: ["words", "swap", "backwards"],
    transform: createReverseTransform("words"),
  }),
  defineStyle({
    id: "reversed-per-word",
    name: "Reversed Inside Words",
    category: "Reversed",
    description: "Keeps word order intact while reversing letters in each word.",
    tags: ["words", "scramble", "backwards"],
    transform: createReverseTransform("per-word"),
  }),

  // Strikethrough (5)
  defineStyle({
    id: "strikethrough-single",
    name: "Single Strikethrough",
    category: "Strikethrough",
    description: "Draws a clean horizontal strike across every character.",
    tags: ["strike", "cross-out", "combining"],
    transform: createCombiningTransform("\u0336"),
  }),
  defineStyle({
    id: "strikethrough-continuous",
    name: "Continuous Strikethrough",
    category: "Strikethrough",
    description: "Extends the horizontal strike across word spaces.",
    tags: ["strike", "continuous", "combining"],
    transform: createCombiningTransform("\u0336", { applyToSpaces: true }),
  }),
  defineStyle({
    id: "strikethrough-slash",
    name: "Diagonal Slash",
    category: "Strikethrough",
    description: "Marks characters with a diagonal combining solidus.",
    tags: ["slash", "diagonal", "combining"],
    transform: createCombiningTransform("\u0338"),
  }),
  defineStyle({
    id: "strikethrough-tilde",
    name: "Tilde Overlay",
    category: "Strikethrough",
    description: "Weaves a subtle wave tilde through each glyph.",
    tags: ["tilde", "wave", "combining"],
    transform: createCombiningTransform("\u0334"),
  }),
  defineStyle({
    id: "strikethrough-bold",
    name: "Bold Strikethrough",
    category: "Strikethrough",
    description: "Combines Bold Serif letterforms with a horizontal strike.",
    tags: ["bold", "strike", "editorial"],
    transform: composeTransforms(
      toBoldSerif,
      createCombiningTransform("\u0336")
    ),
  }),

  // Underline (5)
  defineStyle({
    id: "underline-single",
    name: "Single Underline",
    category: "Underline",
    description: "Adds a clean combining low line beneath each glyph.",
    tags: ["underline", "emphasis", "combining"],
    transform: createCombiningTransform("\u0332"),
  }),
  defineStyle({
    id: "underline-continuous",
    name: "Continuous Underline",
    category: "Underline",
    description: "Draws an unbroken underline across spaces and words.",
    tags: ["underline", "continuous", "combining"],
    transform: createCombiningTransform("\u0332", { applyToSpaces: true }),
  }),
  defineStyle({
    id: "underline-double",
    name: "Double Underline",
    category: "Underline",
    description: "Places a double low line under characters for strong focus.",
    tags: ["underline", "double", "combining"],
    transform: createCombiningTransform("\u0333"),
  }),
  defineStyle({
    id: "underline-overline",
    name: "Overline Rule",
    category: "Underline",
    description: "Places a crisp horizontal rule directly above characters.",
    tags: ["overline", "rule", "combining"],
    transform: createCombiningTransform("\u0305"),
  }),
  defineStyle({
    id: "underline-bold",
    name: "Bold Underline",
    category: "Underline",
    description: "Combines Bold Serif glyphs with a clean baseline underline.",
    tags: ["bold", "underline", "editorial"],
    transform: composeTransforms(
      toBoldSerif,
      createCombiningTransform("\u0332")
    ),
  }),

  // Decorative (9)
  defineStyle({
    id: "deco-guillemets",
    name: "Editorial Guillemets",
    category: "Decorative",
    description: "Bold Serif text framed by European double angle quotes.",
    tags: ["editorial", "quotes", "frame", "bold"],
    transform: createWrappedTransform("« ", " »", toBoldSerif),
  }),
  defineStyle({
    id: "deco-corner-brackets",
    name: "Corner Brackets",
    category: "Decorative",
    description: "Minimal CJK corner brackets for clean pull-outs.",
    tags: ["minimal", "brackets", "japanese", "frame"],
    transform: createWrappedTransform("「", "」"),
  }),
  defineStyle({
    id: "deco-white-brackets",
    name: "Double Corner Brackets",
    category: "Decorative",
    description: "Hollow editorial corner brackets in clean contrast.",
    tags: ["minimal", "brackets", "title"],
    transform: createWrappedTransform("『", "』"),
  }),
  defineStyle({
    id: "deco-lenticular",
    name: "Lenticular Brackets",
    category: "Decorative",
    description: "Solid black lenticular brackets for structured labels.",
    tags: ["brackets", "bold", "label"],
    transform: createWrappedTransform("【", "】"),
  }),
  defineStyle({
    id: "deco-em-dash",
    name: "Editorial Rule Frame",
    category: "Decorative",
    description: "Em-dash bookends paired with Small Caps.",
    tags: ["dash", "editorial", "small-caps"],
    transform: createWrappedTransform("— ", " —", toSmallCapsUniform),
  }),
  defineStyle({
    id: "deco-star-frame",
    name: "Four-Point Star Frame",
    category: "Decorative",
    description: "Crisp geometric stars bracketing Italic Serif.",
    tags: ["star", "italic", "frame"],
    transform: createWrappedTransform("✦ ", " ✦", toItalicSerif),
  }),
  defineStyle({
    id: "deco-diamond-frame",
    name: "Diamond Frame",
    category: "Decorative",
    description: "Inlaid diamond markers framing Technical Monospace.",
    tags: ["diamond", "monospace", "badge"],
    transform: createWrappedTransform("◈ ", " ◈", toMonospace),
  }),
  defineStyle({
    id: "deco-interpunct",
    name: "Interpunct Cadence",
    category: "Decorative",
    description: "Separates characters with centered typographic middle dots.",
    tags: ["dots", "interpunct", "spaced"],
    transform: createSpacedTransform("·"),
  }),
  defineStyle({
    id: "deco-dot-above",
    name: "Dotted Accent Above",
    category: "Decorative",
    description: "Adds a quiet combining dot above each character.",
    tags: ["dots", "combining", "accent"],
    transform: createCombiningTransform("\u0307"),
  }),
];

export function filterStyles(
  styles: UnicodeStyleDefinition[],
  query: string,
  category: CategoryFilter,
  favoriteIds: Set<string>
): UnicodeStyleDefinition[] {
  const normalizedQuery = query.trim().toLowerCase();

  return styles.filter((style) => {
    if (category === "Favorites" && !favoriteIds.has(style.id)) {
      return false;
    }

    if (
      category !== "All" &&
      category !== "Favorites" &&
      style.category !== category
    ) {
      return false;
    }

    if (normalizedQuery.length === 0) {
      return true;
    }

    const haystack = [
      style.name,
      style.category,
      style.description,
      ...style.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function transformStyles(
  styles: UnicodeStyleDefinition[],
  input: string
): TransformedStyleItem[] {
  return styles.map((style) => ({
    style,
    output: input.length > 0 ? style.transform(input) : "",
  }));
}

export function pickRandomStyle(
  styles: UnicodeStyleDefinition[],
  excludeId?: string | null
): UnicodeStyleDefinition | null {
  if (styles.length === 0) {
    return null;
  }

  if (styles.length === 1) {
    return styles[0];
  }

  const pool = excludeId
    ? styles.filter((style) => style.id !== excludeId)
    : styles;
  const candidates = pool.length > 0 ? pool : styles;
  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex] ?? null;
}

export function getCategoryCounts(
  styles: UnicodeStyleDefinition[]
): Record<UnicodeCategory, number> {
  const counts = Object.fromEntries(
    UNICODE_CATEGORIES.map((category) => [category, 0])
  ) as Record<UnicodeCategory, number>;

  for (const style of styles) {
    counts[style.category] += 1;
  }

  return counts;
}
