"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { fontFavoritesStore } from "@/lib/favorites-storage";

export function useFavoriteFonts() {
  const favoriteIdsList = useSyncExternalStore(
    fontFavoritesStore.subscribe,
    fontFavoritesStore.getSnapshot,
    fontFavoritesStore.getServerSnapshot
  );

  const favoriteIds = useMemo(
    () => new Set(favoriteIdsList),
    [favoriteIdsList]
  );

  const toggleFavorite = useCallback((fontId: string) => {
    fontFavoritesStore.toggleId(fontId);
  }, []);

  const clearFavorites = useCallback(() => {
    fontFavoritesStore.clear();
  }, []);

  return {
    favoriteIds,
    favoriteIdsList,
    favoriteCount: favoriteIdsList.length,
    toggleFavorite,
    clearFavorites,
  };
}
