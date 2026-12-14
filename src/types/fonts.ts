export type FontCategory =
  | "Sans Serif"
  | "Serif"
  | "Display"
  | "Handwriting"
  | "Monospace";

export type FontCategoryFilter = "All" | "Favorites" | FontCategory;

export interface FontFamilyRecord {
  id: string;
  name: string;
  category: FontCategory;
  availableWeights: number[];
  defaultWeight: number;
  fontFamily: string;
  fallbackStack: string;
  woff2Files: Record<number, string>;
  primaryTtfFile: string;
  primaryTtfWeight: number;
  googleFontsUrl: string;
  fontsourceUrl: string;
  licenseName: string;
  licenseCode: "OFL-1.1";
  licenseUrl: string;
  attribution: string;
  designers: string[];
  version: string;
  editorialNote: string;
}
