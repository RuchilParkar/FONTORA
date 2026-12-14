import type { Metadata } from "next";
import { SymbolsLibraryWorkspace } from "@/components/tools/SymbolsLibraryWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Symbols & Kaomoji Library",
  description:
    "Searchable library of aesthetic symbols, stars, hearts, arrows, dividers, mathematical and music marks, kaomoji, and emoticons.",
  path: "/symbols",
});

export default function SymbolsPage() {
  return <SymbolsLibraryWorkspace />;
}
