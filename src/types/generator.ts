export type UnicodeCategory =
  | "Bold"
  | "Italic"
  | "Script"
  | "Gothic"
  | "Double-struck"
  | "Monospace"
  | "Bubble"
  | "Squared"
  | "Small caps"
  | "Upside down"
  | "Reversed"
  | "Strikethrough"
  | "Underline"
  | "Decorative";

export type CategoryFilter = "All" | "Favorites" | UnicodeCategory;

export type TextTransformFn = (input: string) => string;

export interface UnicodeStyleDefinition {
  id: string;
  name: string;
  category: UnicodeCategory;
  description: string;
  tags: string[];
  specimen: string;
  transform: TextTransformFn;
}

export interface TransformedStyleItem {
  style: UnicodeStyleDefinition;
  output: string;
}
