import type {
  FontCategory,
  FontCategoryFilter,
  FontFamilyRecord,
} from "@/types/fonts";

export const FONT_CATEGORIES: FontCategory[] = [
  "Sans Serif",
  "Serif",
  "Display",
  "Handwriting",
  "Monospace",
];

export const WEIGHT_LABELS: Record<number, string> = {
  100: "Thin",
  200: "ExtraLight",
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "Semibold",
  700: "Bold",
  800: "ExtraBold",
  900: "Black",
};

export function getWeightLabel(weight: number): string {
  return WEIGHT_LABELS[weight] ?? String(weight);
}

export const FONT_REGISTRY: FontFamilyRecord[] = [
  {
    "id": "inter",
    "name": "Inter",
    "category": "Sans Serif",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Inter",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "100": "/fonts/inter/inter-100.woff2",
      "200": "/fonts/inter/inter-200.woff2",
      "300": "/fonts/inter/inter-300.woff2",
      "400": "/fonts/inter/inter-400.woff2",
      "500": "/fonts/inter/inter-500.woff2",
      "600": "/fonts/inter/inter-600.woff2",
      "700": "/fonts/inter/inter-700.woff2",
      "800": "/fonts/inter/inter-800.woff2",
      "900": "/fonts/inter/inter-900.woff2"
    },
    "primaryTtfFile": "/fonts/inter/inter-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Inter",
    "fontsourceUrl": "https://fontsource.org/fonts/inter",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Rasmus Andersson. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Rasmus Andersson"
    ],
    "version": "5.3.2",
    "editorialNote": "Designed for high-legibility computer screens with tall x-height and open apertures."
  },
  {
    "id": "dm-sans",
    "name": "DM Sans",
    "category": "Sans Serif",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora DM Sans",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "100": "/fonts/dm-sans/dm-sans-100.woff2",
      "200": "/fonts/dm-sans/dm-sans-200.woff2",
      "300": "/fonts/dm-sans/dm-sans-300.woff2",
      "400": "/fonts/dm-sans/dm-sans-400.woff2",
      "500": "/fonts/dm-sans/dm-sans-500.woff2",
      "600": "/fonts/dm-sans/dm-sans-600.woff2",
      "700": "/fonts/dm-sans/dm-sans-700.woff2",
      "800": "/fonts/dm-sans/dm-sans-800.woff2",
      "900": "/fonts/dm-sans/dm-sans-900.woff2"
    },
    "primaryTtfFile": "/fonts/dm-sans/dm-sans-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/DM+Sans",
    "fontsourceUrl": "https://fontsource.org/fonts/dm-sans",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Colophon Foundry. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Colophon Foundry"
    ],
    "version": "5.3.1",
    "editorialNote": "Low-contrast geometric sans suited to clean interfaces and small-size reading."
  },
  {
    "id": "plus-jakarta-sans",
    "name": "Plus Jakarta Sans",
    "category": "Sans Serif",
    "availableWeights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Plus Jakarta Sans",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "200": "/fonts/plus-jakarta-sans/plus-jakarta-sans-200.woff2",
      "300": "/fonts/plus-jakarta-sans/plus-jakarta-sans-300.woff2",
      "400": "/fonts/plus-jakarta-sans/plus-jakarta-sans-400.woff2",
      "500": "/fonts/plus-jakarta-sans/plus-jakarta-sans-500.woff2",
      "600": "/fonts/plus-jakarta-sans/plus-jakarta-sans-600.woff2",
      "700": "/fonts/plus-jakarta-sans/plus-jakarta-sans-700.woff2",
      "800": "/fonts/plus-jakarta-sans/plus-jakarta-sans-800.woff2"
    },
    "primaryTtfFile": "/fonts/plus-jakarta-sans/plus-jakarta-sans-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Plus+Jakarta+Sans",
    "fontsourceUrl": "https://fontsource.org/fonts/plus-jakarta-sans",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Tokotype. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Tokotype"
    ],
    "version": "5.3.1",
    "editorialNote": "Warm modern grotesque with balanced proportions for editorial and product UI."
  },
  {
    "id": "work-sans",
    "name": "Work Sans",
    "category": "Sans Serif",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Work Sans",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "100": "/fonts/work-sans/work-sans-100.woff2",
      "200": "/fonts/work-sans/work-sans-200.woff2",
      "300": "/fonts/work-sans/work-sans-300.woff2",
      "400": "/fonts/work-sans/work-sans-400.woff2",
      "500": "/fonts/work-sans/work-sans-500.woff2",
      "600": "/fonts/work-sans/work-sans-600.woff2",
      "700": "/fonts/work-sans/work-sans-700.woff2",
      "800": "/fonts/work-sans/work-sans-800.woff2",
      "900": "/fonts/work-sans/work-sans-900.woff2"
    },
    "primaryTtfFile": "/fonts/work-sans/work-sans-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Work+Sans",
    "fontsourceUrl": "https://fontsource.org/fonts/work-sans",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Wei Huang. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Wei Huang"
    ],
    "version": "5.3.1",
    "editorialNote": "Early grotesque proportions optimized for clear screen text and mid-sized headlines."
  },
  {
    "id": "manrope",
    "name": "Manrope",
    "category": "Sans Serif",
    "availableWeights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Manrope",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "200": "/fonts/manrope/manrope-200.woff2",
      "300": "/fonts/manrope/manrope-300.woff2",
      "400": "/fonts/manrope/manrope-400.woff2",
      "500": "/fonts/manrope/manrope-500.woff2",
      "600": "/fonts/manrope/manrope-600.woff2",
      "700": "/fonts/manrope/manrope-700.woff2",
      "800": "/fonts/manrope/manrope-800.woff2"
    },
    "primaryTtfFile": "/fonts/manrope/manrope-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Manrope",
    "fontsourceUrl": "https://fontsource.org/fonts/manrope",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Mikhail Sharanda. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Mikhail Sharanda"
    ],
    "version": "5.3.2",
    "editorialNote": "Semi-condensed geometric sans with crisp numerals and tight modern rhythm."
  },
  {
    "id": "ibm-plex-sans",
    "name": "IBM Plex Sans",
    "category": "Sans Serif",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora IBM Plex Sans",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "100": "/fonts/ibm-plex-sans/ibm-plex-sans-100.woff2",
      "200": "/fonts/ibm-plex-sans/ibm-plex-sans-200.woff2",
      "300": "/fonts/ibm-plex-sans/ibm-plex-sans-300.woff2",
      "400": "/fonts/ibm-plex-sans/ibm-plex-sans-400.woff2",
      "500": "/fonts/ibm-plex-sans/ibm-plex-sans-500.woff2",
      "600": "/fonts/ibm-plex-sans/ibm-plex-sans-600.woff2",
      "700": "/fonts/ibm-plex-sans/ibm-plex-sans-700.woff2"
    },
    "primaryTtfFile": "/fonts/ibm-plex-sans/ibm-plex-sans-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/IBM+Plex+Sans",
    "fontsourceUrl": "https://fontsource.org/fonts/ibm-plex-sans",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Mike Abbink, Bold Monday. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Mike Abbink",
      "Bold Monday"
    ],
    "version": "5.3.1",
    "editorialNote": "Neutral, engineered grotesque balancing human warmth with technical clarity."
  },
  {
    "id": "source-sans-3",
    "name": "Source Sans 3",
    "category": "Sans Serif",
    "availableWeights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Source Sans 3",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "200": "/fonts/source-sans-3/source-sans-3-200.woff2",
      "300": "/fonts/source-sans-3/source-sans-3-300.woff2",
      "400": "/fonts/source-sans-3/source-sans-3-400.woff2",
      "500": "/fonts/source-sans-3/source-sans-3-500.woff2",
      "600": "/fonts/source-sans-3/source-sans-3-600.woff2",
      "700": "/fonts/source-sans-3/source-sans-3-700.woff2",
      "800": "/fonts/source-sans-3/source-sans-3-800.woff2",
      "900": "/fonts/source-sans-3/source-sans-3-900.woff2"
    },
    "primaryTtfFile": "/fonts/source-sans-3/source-sans-3-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Source+Sans+3",
    "fontsourceUrl": "https://fontsource.org/fonts/source-sans-3",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Paul D. Hunt. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Paul D. Hunt"
    ],
    "version": "5.3.2",
    "editorialNote": "Open-source humanist sans crafted for calm, sustained reading across interfaces."
  },
  {
    "id": "newsreader",
    "name": "Newsreader",
    "category": "Serif",
    "availableWeights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Newsreader",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "200": "/fonts/newsreader/newsreader-200.woff2",
      "300": "/fonts/newsreader/newsreader-300.woff2",
      "400": "/fonts/newsreader/newsreader-400.woff2",
      "500": "/fonts/newsreader/newsreader-500.woff2",
      "600": "/fonts/newsreader/newsreader-600.woff2",
      "700": "/fonts/newsreader/newsreader-700.woff2",
      "800": "/fonts/newsreader/newsreader-800.woff2"
    },
    "primaryTtfFile": "/fonts/newsreader/newsreader-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Newsreader",
    "fontsourceUrl": "https://fontsource.org/fonts/newsreader",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Production Type. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Production Type"
    ],
    "version": "5.3.1",
    "editorialNote": "Optical-size editorial serif built for long-form journalism and refined headlines."
  },
  {
    "id": "playfair-display",
    "name": "Playfair Display",
    "category": "Serif",
    "availableWeights": [
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Playfair Display",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "400": "/fonts/playfair-display/playfair-display-400.woff2",
      "500": "/fonts/playfair-display/playfair-display-500.woff2",
      "600": "/fonts/playfair-display/playfair-display-600.woff2",
      "700": "/fonts/playfair-display/playfair-display-700.woff2",
      "800": "/fonts/playfair-display/playfair-display-800.woff2",
      "900": "/fonts/playfair-display/playfair-display-900.woff2"
    },
    "primaryTtfFile": "/fonts/playfair-display/playfair-display-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Playfair+Display",
    "fontsourceUrl": "https://fontsource.org/fonts/playfair-display",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Claus Eggers Sørensen. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Claus Eggers Sørensen"
    ],
    "version": "5.3.1",
    "editorialNote": "High-contrast transitional serif inspired by late eighteenth-century letterforms."
  },
  {
    "id": "lora",
    "name": "Lora",
    "category": "Serif",
    "availableWeights": [
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Lora",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "400": "/fonts/lora/lora-400.woff2",
      "500": "/fonts/lora/lora-500.woff2",
      "600": "/fonts/lora/lora-600.woff2",
      "700": "/fonts/lora/lora-700.woff2"
    },
    "primaryTtfFile": "/fonts/lora/lora-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Lora",
    "fontsourceUrl": "https://fontsource.org/fonts/lora",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Cyreal. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Cyreal"
    ],
    "version": "5.3.1",
    "editorialNote": "Contemporary well-balanced serif with brushed curves and steady body rhythm."
  },
  {
    "id": "merriweather",
    "name": "Merriweather",
    "category": "Serif",
    "availableWeights": [
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Merriweather",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "300": "/fonts/merriweather/merriweather-300.woff2",
      "400": "/fonts/merriweather/merriweather-400.woff2",
      "500": "/fonts/merriweather/merriweather-500.woff2",
      "600": "/fonts/merriweather/merriweather-600.woff2",
      "700": "/fonts/merriweather/merriweather-700.woff2",
      "800": "/fonts/merriweather/merriweather-800.woff2",
      "900": "/fonts/merriweather/merriweather-900.woff2"
    },
    "primaryTtfFile": "/fonts/merriweather/merriweather-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Merriweather",
    "fontsourceUrl": "https://fontsource.org/fonts/merriweather",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Sorkin Type. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Sorkin Type"
    ],
    "version": "5.3.1",
    "editorialNote": "Sturdy, slightly condensed serif designed for comfortable reading on screens."
  },
  {
    "id": "cormorant-garamond",
    "name": "Cormorant Garamond",
    "category": "Serif",
    "availableWeights": [
      300,
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Cormorant Garamond",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "300": "/fonts/cormorant-garamond/cormorant-garamond-300.woff2",
      "400": "/fonts/cormorant-garamond/cormorant-garamond-400.woff2",
      "500": "/fonts/cormorant-garamond/cormorant-garamond-500.woff2",
      "600": "/fonts/cormorant-garamond/cormorant-garamond-600.woff2",
      "700": "/fonts/cormorant-garamond/cormorant-garamond-700.woff2"
    },
    "primaryTtfFile": "/fonts/cormorant-garamond/cormorant-garamond-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Cormorant+Garamond",
    "fontsourceUrl": "https://fontsource.org/fonts/cormorant-garamond",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Christian Thalmann. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Christian Thalmann"
    ],
    "version": "5.3.1",
    "editorialNote": "Expressive display-leaning Garamond revival with delicate serifs and crisp italics."
  },
  {
    "id": "libre-baskerville",
    "name": "Libre Baskerville",
    "category": "Serif",
    "availableWeights": [
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Libre Baskerville",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "400": "/fonts/libre-baskerville/libre-baskerville-400.woff2",
      "500": "/fonts/libre-baskerville/libre-baskerville-500.woff2",
      "600": "/fonts/libre-baskerville/libre-baskerville-600.woff2",
      "700": "/fonts/libre-baskerville/libre-baskerville-700.woff2"
    },
    "primaryTtfFile": "/fonts/libre-baskerville/libre-baskerville-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Libre+Baskerville",
    "fontsourceUrl": "https://fontsource.org/fonts/libre-baskerville",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Impallari Type. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Impallari Type"
    ],
    "version": "5.3.1",
    "editorialNote": "Web-calibrated Baskerville with wider proportions and generous counters."
  },
  {
    "id": "eb-garamond",
    "name": "EB Garamond",
    "category": "Serif",
    "availableWeights": [
      400,
      500,
      600,
      700,
      800
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora EB Garamond",
    "fallbackStack": "Georgia, Cambria, serif",
    "woff2Files": {
      "400": "/fonts/eb-garamond/eb-garamond-400.woff2",
      "500": "/fonts/eb-garamond/eb-garamond-500.woff2",
      "600": "/fonts/eb-garamond/eb-garamond-600.woff2",
      "700": "/fonts/eb-garamond/eb-garamond-700.woff2",
      "800": "/fonts/eb-garamond/eb-garamond-800.woff2"
    },
    "primaryTtfFile": "/fonts/eb-garamond/eb-garamond-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/EB+Garamond",
    "fontsourceUrl": "https://fontsource.org/fonts/eb-garamond",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Georg Duffner, Octavio Pardo. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Georg Duffner",
      "Octavio Pardo"
    ],
    "version": "5.3.1",
    "editorialNote": "Classical humanist serif honoring Claude Garamont's sixteenth-century punchcuts."
  },
  {
    "id": "syne",
    "name": "Syne",
    "category": "Display",
    "availableWeights": [
      400,
      500,
      600,
      700,
      800
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Syne",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "400": "/fonts/syne/syne-400.woff2",
      "500": "/fonts/syne/syne-500.woff2",
      "600": "/fonts/syne/syne-600.woff2",
      "700": "/fonts/syne/syne-700.woff2",
      "800": "/fonts/syne/syne-800.woff2"
    },
    "primaryTtfFile": "/fonts/syne/syne-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Syne",
    "fontsourceUrl": "https://fontsource.org/fonts/syne",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Bonjour Monde, Lucas Descroix, George Triantafyllakos. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Bonjour Monde",
      "Lucas Descroix",
      "George Triantafyllakos"
    ],
    "version": "5.3.1",
    "editorialNote": "Art-house display sans with unexpectedly wide proportions and sculptural weights."
  },
  {
    "id": "fraunces",
    "name": "Fraunces",
    "category": "Display",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Fraunces",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "100": "/fonts/fraunces/fraunces-100.woff2",
      "200": "/fonts/fraunces/fraunces-200.woff2",
      "300": "/fonts/fraunces/fraunces-300.woff2",
      "400": "/fonts/fraunces/fraunces-400.woff2",
      "500": "/fonts/fraunces/fraunces-500.woff2",
      "600": "/fonts/fraunces/fraunces-600.woff2",
      "700": "/fonts/fraunces/fraunces-700.woff2",
      "800": "/fonts/fraunces/fraunces-800.woff2",
      "900": "/fonts/fraunces/fraunces-900.woff2"
    },
    "primaryTtfFile": "/fonts/fraunces/fraunces-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Fraunces",
    "fontsourceUrl": "https://fontsource.org/fonts/fraunces",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Undercase Type, Phaedra Charles, Flavia Zimbardi. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Undercase Type",
      "Phaedra Charles",
      "Flavia Zimbardi"
    ],
    "version": "5.3.2",
    "editorialNote": "Soft, expressive old-style display serif with generous curves and characterful warmth."
  },
  {
    "id": "bebas-neue",
    "name": "Bebas Neue",
    "category": "Display",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Bebas Neue",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "400": "/fonts/bebas-neue/bebas-neue-400.woff2"
    },
    "primaryTtfFile": "/fonts/bebas-neue/bebas-neue-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Bebas+Neue",
    "fontsourceUrl": "https://fontsource.org/fonts/bebas-neue",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Ryoichi Tsunekawa. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Ryoichi Tsunekawa"
    ],
    "version": "5.3.1",
    "editorialNote": "Tall, condensed all-caps display face with clean architectural presence."
  },
  {
    "id": "abril-fatface",
    "name": "Abril Fatface",
    "category": "Display",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Abril Fatface",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "400": "/fonts/abril-fatface/abril-fatface-400.woff2"
    },
    "primaryTtfFile": "/fonts/abril-fatface/abril-fatface-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Abril+Fatface",
    "fontsourceUrl": "https://fontsource.org/fonts/abril-fatface",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by TypeTogether. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "TypeTogether"
    ],
    "version": "5.3.1",
    "editorialNote": "Dramatic Didone headline face pairing hairline serifs with heavy vertical strokes."
  },
  {
    "id": "bodoni-moda",
    "name": "Bodoni Moda",
    "category": "Display",
    "availableWeights": [
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Bodoni Moda",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "400": "/fonts/bodoni-moda/bodoni-moda-400.woff2",
      "500": "/fonts/bodoni-moda/bodoni-moda-500.woff2",
      "600": "/fonts/bodoni-moda/bodoni-moda-600.woff2",
      "700": "/fonts/bodoni-moda/bodoni-moda-700.woff2",
      "800": "/fonts/bodoni-moda/bodoni-moda-800.woff2",
      "900": "/fonts/bodoni-moda/bodoni-moda-900.woff2"
    },
    "primaryTtfFile": "/fonts/bodoni-moda/bodoni-moda-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Bodoni+Moda",
    "fontsourceUrl": "https://fontsource.org/fonts/bodoni-moda",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Owen Earl. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Owen Earl"
    ],
    "version": "5.3.1",
    "editorialNote": "Modern high-contrast Bodoni revival tailored for fashion and editorial mastheads."
  },
  {
    "id": "archivo-black",
    "name": "Archivo Black",
    "category": "Display",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Archivo Black",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "400": "/fonts/archivo-black/archivo-black-400.woff2"
    },
    "primaryTtfFile": "/fonts/archivo-black/archivo-black-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Archivo+Black",
    "fontsourceUrl": "https://fontsource.org/fonts/archivo-black",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Omnibus-Type. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Omnibus-Type"
    ],
    "version": "5.3.1",
    "editorialNote": "Heavy grotesque display weight built for compact, authoritative headlines."
  },
  {
    "id": "cinzel",
    "name": "Cinzel",
    "category": "Display",
    "availableWeights": [
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Cinzel",
    "fallbackStack": "system-ui, -apple-system, sans-serif",
    "woff2Files": {
      "400": "/fonts/cinzel/cinzel-400.woff2",
      "500": "/fonts/cinzel/cinzel-500.woff2",
      "600": "/fonts/cinzel/cinzel-600.woff2",
      "700": "/fonts/cinzel/cinzel-700.woff2",
      "800": "/fonts/cinzel/cinzel-800.woff2",
      "900": "/fonts/cinzel/cinzel-900.woff2"
    },
    "primaryTtfFile": "/fonts/cinzel/cinzel-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Cinzel",
    "fontsourceUrl": "https://fontsource.org/fonts/cinzel",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Natanael Gama. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Natanael Gama"
    ],
    "version": "5.3.1",
    "editorialNote": "Classical Roman-inspired display serif with chiseled capitals and poised spacing."
  },
  {
    "id": "caveat",
    "name": "Caveat",
    "category": "Handwriting",
    "availableWeights": [
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Caveat",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "400": "/fonts/caveat/caveat-400.woff2",
      "500": "/fonts/caveat/caveat-500.woff2",
      "600": "/fonts/caveat/caveat-600.woff2",
      "700": "/fonts/caveat/caveat-700.woff2"
    },
    "primaryTtfFile": "/fonts/caveat/caveat-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Caveat",
    "fontsourceUrl": "https://fontsource.org/fonts/caveat",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Impallari Type. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Impallari Type"
    ],
    "version": "5.3.1",
    "editorialNote": "Natural, brisk handwriting face with casual strokes for notes and annotations."
  },
  {
    "id": "dancing-script",
    "name": "Dancing Script",
    "category": "Handwriting",
    "availableWeights": [
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Dancing Script",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "400": "/fonts/dancing-script/dancing-script-400.woff2",
      "500": "/fonts/dancing-script/dancing-script-500.woff2",
      "600": "/fonts/dancing-script/dancing-script-600.woff2",
      "700": "/fonts/dancing-script/dancing-script-700.woff2"
    },
    "primaryTtfFile": "/fonts/dancing-script/dancing-script-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Dancing+Script",
    "fontsourceUrl": "https://fontsource.org/fonts/dancing-script",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Impallari Type. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Impallari Type"
    ],
    "version": "5.3.1",
    "editorialNote": "Lively, bouncing connected script with friendly informal cadence."
  },
  {
    "id": "pacifico",
    "name": "Pacifico",
    "category": "Handwriting",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Pacifico",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "400": "/fonts/pacifico/pacifico-400.woff2"
    },
    "primaryTtfFile": "/fonts/pacifico/pacifico-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Pacifico",
    "fontsourceUrl": "https://fontsource.org/fonts/pacifico",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Vernon Adams, Jacques Le Bailly, Botjo Nikoltchev, Ani Petrova. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Vernon Adams",
      "Jacques Le Bailly",
      "Botjo Nikoltchev",
      "Ani Petrova"
    ],
    "version": "5.3.1",
    "editorialNote": "Brush-lettered retro script inspired by mid-century surf culture signage."
  },
  {
    "id": "kalam",
    "name": "Kalam",
    "category": "Handwriting",
    "availableWeights": [
      300,
      400,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Kalam",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "300": "/fonts/kalam/kalam-300.woff2",
      "400": "/fonts/kalam/kalam-400.woff2",
      "700": "/fonts/kalam/kalam-700.woff2"
    },
    "primaryTtfFile": "/fonts/kalam/kalam-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Kalam",
    "fontsourceUrl": "https://fontsource.org/fonts/kalam",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Indian Type Foundry. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Indian Type Foundry"
    ],
    "version": "5.3.1",
    "editorialNote": "Informal pen-drawn script crafted for natural warmth and clear legibility."
  },
  {
    "id": "sacramento",
    "name": "Sacramento",
    "category": "Handwriting",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Sacramento",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "400": "/fonts/sacramento/sacramento-400.woff2"
    },
    "primaryTtfFile": "/fonts/sacramento/sacramento-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Sacramento",
    "fontsourceUrl": "https://fontsource.org/fonts/sacramento",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Astigmatic. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Astigmatic"
    ],
    "version": "5.3.1",
    "editorialNote": "Monolinear semi-connected script recalling 1950s hand-lettered stationery."
  },
  {
    "id": "patrick-hand",
    "name": "Patrick Hand",
    "category": "Handwriting",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Patrick Hand",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "400": "/fonts/patrick-hand/patrick-hand-400.woff2"
    },
    "primaryTtfFile": "/fonts/patrick-hand/patrick-hand-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Patrick+Hand",
    "fontsourceUrl": "https://fontsource.org/fonts/patrick-hand",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Patrick Wagesreiter. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Patrick Wagesreiter"
    ],
    "version": "5.3.1",
    "editorialNote": "Friendly, neat felt-tip handwriting face based on the designer's own penmanship."
  },
  {
    "id": "great-vibes",
    "name": "Great Vibes",
    "category": "Handwriting",
    "availableWeights": [
      400
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Great Vibes",
    "fallbackStack": "cursive, Georgia, serif",
    "woff2Files": {
      "400": "/fonts/great-vibes/great-vibes-400.woff2"
    },
    "primaryTtfFile": "/fonts/great-vibes/great-vibes-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Great+Vibes",
    "fontsourceUrl": "https://fontsource.org/fonts/great-vibes",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Robert Leuschke. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Robert Leuschke"
    ],
    "version": "5.3.1",
    "editorialNote": "Flowing formal calligraphic script with sweeping capitals and graceful joins."
  },
  {
    "id": "jetbrains-mono",
    "name": "JetBrains Mono",
    "category": "Monospace",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora JetBrains Mono",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "100": "/fonts/jetbrains-mono/jetbrains-mono-100.woff2",
      "200": "/fonts/jetbrains-mono/jetbrains-mono-200.woff2",
      "300": "/fonts/jetbrains-mono/jetbrains-mono-300.woff2",
      "400": "/fonts/jetbrains-mono/jetbrains-mono-400.woff2",
      "500": "/fonts/jetbrains-mono/jetbrains-mono-500.woff2",
      "600": "/fonts/jetbrains-mono/jetbrains-mono-600.woff2",
      "700": "/fonts/jetbrains-mono/jetbrains-mono-700.woff2",
      "800": "/fonts/jetbrains-mono/jetbrains-mono-800.woff2"
    },
    "primaryTtfFile": "/fonts/jetbrains-mono/jetbrains-mono-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/JetBrains+Mono",
    "fontsourceUrl": "https://fontsource.org/fonts/jetbrains-mono",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by JetBrains, Philipp Nurullin, Konstantin Bulenkov. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "JetBrains",
      "Philipp Nurullin",
      "Konstantin Bulenkov"
    ],
    "version": "5.3.1",
    "editorialNote": "Developer-focused monospace with increased height and crisp character distinction."
  },
  {
    "id": "fira-code",
    "name": "Fira Code",
    "category": "Monospace",
    "availableWeights": [
      300,
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Fira Code",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "300": "/fonts/fira-code/fira-code-300.woff2",
      "400": "/fonts/fira-code/fira-code-400.woff2",
      "500": "/fonts/fira-code/fira-code-500.woff2",
      "600": "/fonts/fira-code/fira-code-600.woff2",
      "700": "/fonts/fira-code/fira-code-700.woff2"
    },
    "primaryTtfFile": "/fonts/fira-code/fira-code-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Fira+Code",
    "fontsourceUrl": "https://fontsource.org/fonts/fira-code",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by The Mozilla Foundation, Telefonica S.A., Nikita Prokopov. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "The Mozilla Foundation",
      "Telefonica S.A.",
      "Nikita Prokopov"
    ],
    "version": "5.3.1",
    "editorialNote": "Programmatic monospace built around clean spacing and technical legibility."
  },
  {
    "id": "ibm-plex-mono",
    "name": "IBM Plex Mono",
    "category": "Monospace",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora IBM Plex Mono",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "100": "/fonts/ibm-plex-mono/ibm-plex-mono-100.woff2",
      "200": "/fonts/ibm-plex-mono/ibm-plex-mono-200.woff2",
      "300": "/fonts/ibm-plex-mono/ibm-plex-mono-300.woff2",
      "400": "/fonts/ibm-plex-mono/ibm-plex-mono-400.woff2",
      "500": "/fonts/ibm-plex-mono/ibm-plex-mono-500.woff2",
      "600": "/fonts/ibm-plex-mono/ibm-plex-mono-600.woff2",
      "700": "/fonts/ibm-plex-mono/ibm-plex-mono-700.woff2"
    },
    "primaryTtfFile": "/fonts/ibm-plex-mono/ibm-plex-mono-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/IBM+Plex+Mono",
    "fontsourceUrl": "https://fontsource.org/fonts/ibm-plex-mono",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Mike Abbink, Bold Monday. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Mike Abbink",
      "Bold Monday"
    ],
    "version": "5.3.2",
    "editorialNote": "Crisp fixed-width companion to Plex Sans with unmistakable mechanical poise."
  },
  {
    "id": "space-mono",
    "name": "Space Mono",
    "category": "Monospace",
    "availableWeights": [
      400,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Space Mono",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "400": "/fonts/space-mono/space-mono-400.woff2",
      "700": "/fonts/space-mono/space-mono-700.woff2"
    },
    "primaryTtfFile": "/fonts/space-mono/space-mono-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Space+Mono",
    "fontsourceUrl": "https://fontsource.org/fonts/space-mono",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Colophon Foundry. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Colophon Foundry"
    ],
    "version": "5.3.1",
    "editorialNote": "Editorial geometric monospace balancing quirky ink traps with fixed-width cadence."
  },
  {
    "id": "source-code-pro",
    "name": "Source Code Pro",
    "category": "Monospace",
    "availableWeights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Source Code Pro",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "200": "/fonts/source-code-pro/source-code-pro-200.woff2",
      "300": "/fonts/source-code-pro/source-code-pro-300.woff2",
      "400": "/fonts/source-code-pro/source-code-pro-400.woff2",
      "500": "/fonts/source-code-pro/source-code-pro-500.woff2",
      "600": "/fonts/source-code-pro/source-code-pro-600.woff2",
      "700": "/fonts/source-code-pro/source-code-pro-700.woff2",
      "800": "/fonts/source-code-pro/source-code-pro-800.woff2",
      "900": "/fonts/source-code-pro/source-code-pro-900.woff2"
    },
    "primaryTtfFile": "/fonts/source-code-pro/source-code-pro-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Source+Code+Pro",
    "fontsourceUrl": "https://fontsource.org/fonts/source-code-pro",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Paul D. Hunt. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Paul D. Hunt"
    ],
    "version": "5.3.2",
    "editorialNote": "Balanced open-source coding monospace with generous proportions."
  },
  {
    "id": "inconsolata",
    "name": "Inconsolata",
    "category": "Monospace",
    "availableWeights": [
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Inconsolata",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "200": "/fonts/inconsolata/inconsolata-200.woff2",
      "300": "/fonts/inconsolata/inconsolata-300.woff2",
      "400": "/fonts/inconsolata/inconsolata-400.woff2",
      "500": "/fonts/inconsolata/inconsolata-500.woff2",
      "600": "/fonts/inconsolata/inconsolata-600.woff2",
      "700": "/fonts/inconsolata/inconsolata-700.woff2",
      "800": "/fonts/inconsolata/inconsolata-800.woff2",
      "900": "/fonts/inconsolata/inconsolata-900.woff2"
    },
    "primaryTtfFile": "/fonts/inconsolata/inconsolata-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Inconsolata",
    "fontsourceUrl": "https://fontsource.org/fonts/inconsolata",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Raph Levien. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Raph Levien"
    ],
    "version": "5.3.1",
    "editorialNote": "Clean humanist monospace inspired by Consolas and classic letterpress forms."
  },
  {
    "id": "roboto-mono",
    "name": "Roboto Mono",
    "category": "Monospace",
    "availableWeights": [
      100,
      200,
      300,
      400,
      500,
      600,
      700
    ],
    "defaultWeight": 400,
    "fontFamily": "Fontora Roboto Mono",
    "fallbackStack": "ui-monospace, SFMono-Regular, monospace",
    "woff2Files": {
      "100": "/fonts/roboto-mono/roboto-mono-100.woff2",
      "200": "/fonts/roboto-mono/roboto-mono-200.woff2",
      "300": "/fonts/roboto-mono/roboto-mono-300.woff2",
      "400": "/fonts/roboto-mono/roboto-mono-400.woff2",
      "500": "/fonts/roboto-mono/roboto-mono-500.woff2",
      "600": "/fonts/roboto-mono/roboto-mono-600.woff2",
      "700": "/fonts/roboto-mono/roboto-mono-700.woff2"
    },
    "primaryTtfFile": "/fonts/roboto-mono/roboto-mono-400.ttf",
    "primaryTtfWeight": 400,
    "googleFontsUrl": "https://fonts.google.com/specimen/Roboto+Mono",
    "fontsourceUrl": "https://fontsource.org/fonts/roboto-mono",
    "licenseName": "SIL Open Font License 1.1",
    "licenseCode": "OFL-1.1",
    "licenseUrl": "/fonts/OFL-1.1.txt",
    "attribution": "Designed by Christian Robertson. Distributed under the SIL Open Font License 1.1.",
    "designers": [
      "Christian Robertson"
    ],
    "version": "5.3.1",
    "editorialNote": "Optimized fixed-width sans with clear glyph differentiation for code and tables."
  }
];

export function getFontBySlug(slug: string): FontFamilyRecord | undefined {
  return FONT_REGISTRY.find((font) => font.id === slug);
}

export function getClosestAvailableWeight(
  font: FontFamilyRecord,
  desiredWeight: number
): number {
  if (font.availableWeights.includes(desiredWeight)) {
    return desiredWeight;
  }

  return font.availableWeights.reduce((closest, candidate) => {
    const candidateDiff = Math.abs(candidate - desiredWeight);
    const closestDiff = Math.abs(closest - desiredWeight);
    return candidateDiff < closestDiff ? candidate : closest;
  }, font.defaultWeight);
}

export function filterFonts(
  fonts: FontFamilyRecord[],
  query: string,
  category: FontCategoryFilter,
  favoriteIds: Set<string>
): FontFamilyRecord[] {
  const normalizedQuery = query.trim().toLowerCase();

  return fonts.filter((font) => {
    if (category === "Favorites" && !favoriteIds.has(font.id)) {
      return false;
    }

    if (
      category !== "All" &&
      category !== "Favorites" &&
      font.category !== category
    ) {
      return false;
    }

    if (normalizedQuery.length === 0) {
      return true;
    }

    const haystack = [
      font.name,
      font.category,
      font.editorialNote,
      ...font.designers,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getFontCategoryCounts(
  fonts: FontFamilyRecord[]
): Record<FontCategory, number> {
  const counts = Object.fromEntries(
    FONT_CATEGORIES.map((category) => [category, 0])
  ) as Record<FontCategory, number>;

  for (const font of fonts) {
    counts[font.category] += 1;
  }

  return counts;
}
