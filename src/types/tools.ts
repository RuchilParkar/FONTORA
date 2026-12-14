export interface BioPlatformPreset {
  id: string;
  label: string;
  limit: number;
}

export interface BioTemplate {
  id: string;
  name: string;
  role: string;
  content: string;
}

export type GamingCategory =
  | "Minimal"
  | "Dark"
  | "Futuristic"
  | "Gothic"
  | "Competitive"
  | "Aesthetic";

export type GamingCategoryFilter = "All" | "Favorites" | GamingCategory;

export interface GeneratedUsername {
  id: string;
  value: string;
  category: GamingCategory;
  patternLabel: string;
  styleName: string;
}

export interface FavoriteUsernameItem {
  id: string;
  value: string;
  category: GamingCategory;
}

export type SymbolCategory =
  | "Aesthetic symbols"
  | "Stars and sparkles"
  | "Hearts"
  | "Arrows"
  | "Decorative separators"
  | "Mathematical symbols"
  | "Music symbols"
  | "Kaomoji"
  | "Emoticons";

export type SymbolCategoryFilter =
  | "All"
  | "Favorites"
  | "Recent"
  | SymbolCategory;

export interface SymbolItem {
  id: string;
  symbol: string;
  name: string;
  category: SymbolCategory;
  keywords: string[];
}

export interface FontPairingConfig {
  id: string;
  headingFontId: string;
  bodyFontId: string;
  headingWeight: number;
  bodyWeight: number;
  headingSize: number;
  bodySize: number;
  headingLineHeight: number;
  bodyLineHeight: number;
  headingLetterSpacing: number;
  bodyLetterSpacing: number;
}
