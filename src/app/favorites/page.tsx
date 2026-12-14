import type { Metadata } from "next";
import { FavoritesWorkspace } from "@/components/favorites/FavoritesWorkspace";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Favorites",
  description:
    "Your saved typefaces, Unicode styles, gaming names, symbols, and font pairings stored locally in your browser.",
  path: "/favorites",
});

export default function FavoritesPage() {
  return <FavoritesWorkspace />;
}
