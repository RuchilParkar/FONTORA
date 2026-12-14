"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  clearFavoriteStyleIds,
  FAVORITES_CHANGE_EVENT,
  getFavoriteStyleIdsServerSnapshot,
  getFavoriteStyleIdsSnapshot,
  toggleFavoriteStyleId,
} from "@/lib/favorites-storage";

function subscribeToFavorites(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(FAVORITES_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(FAVORITES_CHANGE_EVENT, onStoreChange);
  };
}

export function useFavoriteStyles() {
  const favoriteIdsList = useSyncExternalStore(
    subscribeToFavorites,
    getFavoriteStyleIdsSnapshot,
    getFavoriteStyleIdsServerSnapshot
  );

  const favoriteIds = useMemo(
    () => new Set(favoriteIdsList),
    [favoriteIdsList]
  );

  const toggleFavorite = useCallback((styleId: string) => {
    toggleFavoriteStyleId(styleId);
  }, []);

  const clearFavorites = useCallback(() => {
    clearFavoriteStyleIds();
  }, []);

  return {
    favoriteIds,
    favoriteIdsList,
    favoriteCount: favoriteIdsList.length,
    toggleFavorite,
    clearFavorites,
  };
}
