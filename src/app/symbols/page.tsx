import type { Metadata } from "next";
import { SymbolsLibraryWorkspace } from "@/components/tools/SymbolsLibraryWorkspace";

export const metadata: Metadata = {
  title: "Symbols & Kaomoji",
  description:
    "Searchable library of aesthetic symbols, stars, hearts, arrows, dividers, mathematical and music marks, kaomoji, and emoticons.",
};

export default function SymbolsPage() {
  return <SymbolsLibraryWorkspace />;
}
