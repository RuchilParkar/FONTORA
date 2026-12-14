import type { FavoriteUsernameItem, FontPairingConfig } from "@/types/tools";

export const FAVORITE_STYLES_STORAGE_KEY = "fontora:favorite-unicode-styles";
export const FAVORITES_CHANGE_EVENT = "fontora:favorites-change";

export const FAVORITE_FONTS_STORAGE_KEY = "fontora:favorite-font-families";
export const FONT_FAVORITES_CHANGE_EVENT = "fontora:font-favorites-change";

export const FAVORITE_USERNAMES_STORAGE_KEY = "fontora:favorite-usernames";
export const USERNAME_FAVORITES_CHANGE_EVENT = "fontora:username-favorites-change";

export const FAVORITE_SYMBOLS_STORAGE_KEY = "fontora:favorite-symbols";
export const SYMBOL_FAVORITES_CHANGE_EVENT = "fontora:symbol-favorites-change";

export const RECENT_SYMBOLS_STORAGE_KEY = "fontora:recent-symbols";
export const RECENT_SYMBOLS_CHANGE_EVENT = "fontora:recent-symbols-change";

export const FAVORITE_PAIRINGS_STORAGE_KEY = "fontora:favorite-font-pairings";
export const PAIRING_FAVORITES_CHANGE_EVENT = "fontora:pairing-favorites-change";

export interface LocalStorageJsonStore<T> {
  getSnapshot: () => T[];
  getServerSnapshot: () => T[];
  saveItems: (items: T[]) => void;
  clear: () => void;
  subscribe: (onStoreChange: () => void) => () => void;
}

export function createLocalStorageJsonStore<T>(
  storageKey: string,
  changeEventName: string,
  validator: (value: unknown) => value is T
): LocalStorageJsonStore<T> {
  const emptyList: T[] = [];
  let cachedRawValue: string | null = null;
  let cachedParsed: T[] = emptyList;

  function getSnapshot(): T[] {
    if (typeof window === "undefined") {
      return emptyList;
    }

    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === cachedRawValue) {
        return cachedParsed;
      }

      cachedRawValue = raw;
      if (!raw) {
        cachedParsed = emptyList;
        return cachedParsed;
      }

      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        cachedParsed = parsed.filter(validator);
      } else {
        cachedParsed = emptyList;
      }

      return cachedParsed;
    } catch {
      return emptyList;
    }
  }

  function getServerSnapshot(): T[] {
    return emptyList;
  }

  function saveItems(items: T[]): void {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const serialized = JSON.stringify(items);
      window.localStorage.setItem(storageKey, serialized);
      cachedRawValue = serialized;
      cachedParsed = items;
      window.dispatchEvent(new Event(changeEventName));
    } catch {
      // Ignore quota or privacy-mode storage write failures gracefully.
    }
  }

  function clear(): void {
    saveItems([]);
  }

  function subscribe(onStoreChange: () => void): () => void {
    if (typeof window === "undefined") {
      return () => {};
    }

    window.addEventListener("storage", onStoreChange);
    window.addEventListener(changeEventName, onStoreChange);

    return () => {
      window.removeEventListener("storage", onStoreChange);
      window.removeEventListener(changeEventName, onStoreChange);
    };
  }

  return {
    getSnapshot,
    getServerSnapshot,
    saveItems,
    clear,
    subscribe,
  };
}

export interface LocalStorageIdStore extends LocalStorageJsonStore<string> {
  saveIds: (ids: string[]) => void;
  toggleId: (id: string) => string[];
}

export function createLocalStorageIdStore(
  storageKey: string,
  changeEventName: string
): LocalStorageIdStore {
  const baseStore = createLocalStorageJsonStore<string>(
    storageKey,
    changeEventName,
    (value): value is string => typeof value === "string"
  );

  function saveIds(ids: string[]): void {
    baseStore.saveItems(Array.from(new Set(ids)));
  }

  function toggleId(id: string): string[] {
    const current = baseStore.getSnapshot();
    const exists = current.includes(id);
    const next = exists
      ? current.filter((existing) => existing !== id)
      : [...current, id];
    saveIds(next);
    return next;
  }

  return {
    ...baseStore,
    saveIds,
    toggleId,
  };
}

export const unicodeFavoritesStore = createLocalStorageIdStore(
  FAVORITE_STYLES_STORAGE_KEY,
  FAVORITES_CHANGE_EVENT
);

export const fontFavoritesStore = createLocalStorageIdStore(
  FAVORITE_FONTS_STORAGE_KEY,
  FONT_FAVORITES_CHANGE_EVENT
);

export const symbolFavoritesStore = createLocalStorageIdStore(
  FAVORITE_SYMBOLS_STORAGE_KEY,
  SYMBOL_FAVORITES_CHANGE_EVENT
);

export const recentSymbolsStore = createLocalStorageIdStore(
  RECENT_SYMBOLS_STORAGE_KEY,
  RECENT_SYMBOLS_CHANGE_EVENT
);

export const usernameFavoritesStore =
  createLocalStorageJsonStore<FavoriteUsernameItem>(
    FAVORITE_USERNAMES_STORAGE_KEY,
    USERNAME_FAVORITES_CHANGE_EVENT,
    (value): value is FavoriteUsernameItem =>
      typeof value === "object" &&
      value !== null &&
      typeof (value as FavoriteUsernameItem).id === "string" &&
      typeof (value as FavoriteUsernameItem).value === "string" &&
      typeof (value as FavoriteUsernameItem).category === "string"
  );

export const pairingFavoritesStore =
  createLocalStorageJsonStore<FontPairingConfig>(
    FAVORITE_PAIRINGS_STORAGE_KEY,
    PAIRING_FAVORITES_CHANGE_EVENT,
    (value): value is FontPairingConfig =>
      typeof value === "object" &&
      value !== null &&
      typeof (value as FontPairingConfig).id === "string" &&
      typeof (value as FontPairingConfig).headingFontId === "string" &&
      typeof (value as FontPairingConfig).bodyFontId === "string"
  );

export const getFavoriteStyleIdsSnapshot = unicodeFavoritesStore.getSnapshot;
export const getFavoriteStyleIdsServerSnapshot =
  unicodeFavoritesStore.getServerSnapshot;
export const saveFavoriteStyleIds = unicodeFavoritesStore.saveIds;
export const toggleFavoriteStyleId = unicodeFavoritesStore.toggleId;
export const clearFavoriteStyleIds = unicodeFavoritesStore.clear;
