import type { TypographyStyleGuide } from "@/types/typography";

export const TYPOGRAPHY_STYLE_GUIDES: TypographyStyleGuide[] = [
  {
    id: "serif",
    name: "Serif",
    specimenGlyph: "Aa",
    specimenFontClass: "font-serif",
    sampleLine: "Measured rhythm for long reading.",
    traits: "Bracketed terminals · Stroke contrast",
    description:
      "Rooted in literary print tradition. Small finishing strokes guide the eye horizontally across sentences and bring warmth to editorial headlines.",
    bestFor: "Essays, editorial titles, bookish brands",
  },
  {
    id: "sans-serif",
    name: "Sans-Serif",
    specimenGlyph: "Rg",
    specimenFontClass: "font-sans",
    sampleLine: "Direct clarity at any interface scale.",
    traits: "Open apertures · Even stroke weight",
    description:
      "Stripped of decorative terminals for crisp legibility on screens. Neutral proportions let hierarchy come from size and spacing rather than ornament.",
    bestFor: "Navigation, UI labels, modern products",
  },
  {
    id: "monospace",
    name: "Monospace",
    specimenGlyph: "01",
    specimenFontClass: "font-mono",
    sampleLine: "Every glyph occupies equal ground.",
    traits: "Fixed advance width · Tabular figures",
    description:
      "Each letter, numeral, and punctuation mark shares an identical horizontal cell, creating rhythmic vertical alignment for technical detail.",
    bestFor: "Code, metadata, specifications, tables",
  },
  {
    id: "display",
    name: "Editorial Display",
    specimenGlyph: "Ff",
    specimenFontClass: "font-serif font-medium tracking-tight",
    sampleLine: "Expressive scale built for first impressions.",
    traits: "Tight tracking · High optical detail",
    description:
      "Designed to command space at large point sizes. Subtle ligatures and sculpted curves reward generous whitespace around short statements.",
    bestFor: "Hero statements, mastheads, posters",
  },
  {
    id: "italic",
    name: "Cursive & Italic",
    specimenGlyph: "Et",
    specimenFontClass: "font-serif italic",
    sampleLine: "Subtle inflection within steady prose.",
    traits: "Angled axis · Calligraphic flow",
    description:
      "True italics are redrawn rather than mechanically slanted, introducing quiet cadence and emphasis without shouting in bold uppercase.",
    bestFor: "Pull quotes, titles, gentle emphasis",
  },
  {
    id: "unicode-stylistic",
    name: "Unicode Stylistic",
    specimenGlyph: "𝔉",
    specimenFontClass: "font-sans",
    sampleLine: "𝐏𝐨𝐫𝐭𝐚𝐛𝐥𝐞 𝐬𝐭𝐲𝐥𝐞 𝐟𝐨𝐫 𝐩𝐥𝐚𝐢𝐧 𝐭𝐞𝐱𝐭.",
    traits: "Codepoint mapped · Zero font dependency",
    description:
      "Specialized Unicode blocks carry distinct visual weights and forms inside plain text fields where rich HTML or CSS styling is unavailable.",
    bestFor: "Social bios, plain-text notes, headers",
  },
];
