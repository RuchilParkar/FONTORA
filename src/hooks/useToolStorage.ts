"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  pairingFavoritesStore,
  recentSymbolsStore,
  symbolFavoritesStore,
  usernameFavoritesStore,
} from "@/lib/favorites-storage";
import type { FavoriteUsernameItem, FontPairingConfig } from "@/types/tools";

const MAX_RECENT_SYMBOLS = 24;

export function useFavoriteUsernames() {
  const favorites = useSyncExternalStore(
    usernameFavoritesStore.subscribe,
    usernameFavoritesStore.getSnapshot,
    usernameFavoritesStore.getServerSnapshot
  );

  const favoriteValueSet = useMemo(
    () => new Set(favorites.map((item) => item.value)),
    [favorites]
  );

  const toggleFavoriteUsername = useCallback((item: FavoriteUsernameItem) => {
    const current = usernameFavoritesStore.getSnapshot();
    const exists = current.some((entry) => entry.value === item.value);
    const next = exists
      ? current.filter((entry) => entry.value !== item.value)
      : [item, ...current];
    usernameFavoritesStore.saveItems(next);
  }, []);

  const clearFavoriteUsernames = useCallback(() => {
    usernameFavoritesStore.clear();
  }, []);

  return {
    favorites,
    favoriteValueSet,
    favoriteCount: favorites.length,
    toggleFavoriteUsername,
    clearFavoriteUsernames,
  };
}

export function useSymbolStorage() {
  const favoriteIdsList = useSyncExternalStore(
    symbolFavoritesStore.subscribe,
    symbolFavoritesStore.getSnapshot,
    symbolFavoritesStore.getServerSnapshot
  );

  const recentIdsList = useSyncExternalStore(
    recentSymbolsStore.subscribe,
    recentSymbolsStore.getSnapshot,
    recentSymbolsStore.getServerSnapshot
  );

  const favoriteIds = useMemo(
    () => new Set(favoriteIdsList),
    [favoriteIdsList]
  );

  const toggleFavoriteSymbol = useCallback((symbolId: string) => {
    symbolFavoritesStore.toggleId(symbolId);
  }, []);

  const clearFavoriteSymbols = useCallback(() => {
    symbolFavoritesStore.clear();
  }, []);

  const recordRecentSymbol = useCallback((symbolId: string) => {
    const current = recentSymbolsStore.getSnapshot();
    const next = [
      symbolId,
      ...current.filter((existing) => existing !== symbolId),
    ].slice(0, MAX_RECENT_SYMBOLS);
    recentSymbolsStore.saveItems(next);
  }, []);

  const clearRecentSymbols = useCallback(() => {
    recentSymbolsStore.clear();
  }, []);

  return {
    favoriteIds,
    favoriteCount: favoriteIdsList.length,
    recentIdsList,
    toggleFavoriteSymbol,
    clearFavoriteSymbols,
    recordRecentSymbol,
    clearRecentSymbols,
  };
}

export function useFavoritePairings() {
  const pairings = useSyncExternalStore(
    pairingFavoritesStore.subscribe,
    pairingFavoritesStore.getSnapshot,
    pairingFavoritesStore.getServerSnapshot
  );

  const savePairing = useCallback((pairing: FontPairingConfig) => {
    const current = pairingFavoritesStore.getSnapshot();
    const exists = current.some((entry) => entry.id === pairing.id);
    const next = exists
      ? current.map((entry) => (entry.id === pairing.id ? pairing : entry))
      : [pairing, ...current];
    pairingFavoritesStore.saveItems(next);
  }, []);

  const removePairing = useCallback((pairingId: string) => {
    const current = pairingFavoritesStore.getSnapshot();
    pairingFavoritesStore.saveItems(
      current.filter((entry) => entry.id !== pairingId)
    );
  }, []);

  const clearPairings = useCallback(() => {
    pairingFavoritesStore.clear();
  }, []);

  return {
    pairings,
    pairingCount: pairings.length,
    savePairing,
    removePairing,
    clearPairings,
  };
}
