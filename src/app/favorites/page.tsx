import type { Metadata } from "next";
import { FavoritesWorkspace } from "@/components/favorites/FavoritesWorkspace";

export const metadata: Metadata = {
  title: "Favorites",
  description:
    "Your saved Unicode text styles stored locally in your browser.",
};

export default function FavoritesPage() {
  return <FavoritesWorkspace />;
}
