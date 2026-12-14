export const FAVORITE_STYLES_STORAGE_KEY = "fontora:favorite-unicode-styles";
export const FAVORITES_CHANGE_EVENT = "fontora:favorites-change";

export const FAVORITE_FONTS_STORAGE_KEY = "fontora:favorite-font-families";
export const FONT_FAVORITES_CHANGE_EVENT = "fontora:font-favorites-change";

const EMPTY_IDS: string[] = [];

export interface LocalStorageIdStore {
  getSnapshot: () => string[];
  getServerSnapshot: () => string[];
  saveIds: (ids: string[]) => void;
  toggleId: (id: string) => string[];
  clear: () => void;
  subscribe: (onStoreChange: () => void) => () => void;
}

export function createLocalStorageIdStore(
  storageKey: string,
  changeEventName: string
): LocalStorageIdStore {
  let cachedRawValue: string | null = null;
  let cachedParsedIds: string[] = EMPTY_IDS;

  function getSnapshot(): string[] {
    if (typeof window === "undefined") {
      return EMPTY_IDS;
    }

    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === cachedRawValue) {
        return cachedParsedIds;
      }

      cachedRawValue = raw;
      if (!raw) {
        cachedParsedIds = EMPTY_IDS;
        return cachedParsedIds;
      }

      const parsed: unknown = JSON.parse(raw);
      if (
        Array.isArray(parsed) &&
        parsed.every((item): item is string => typeof item === "string")
      ) {
        cachedParsedIds = parsed;
      } else {
        cachedParsedIds = EMPTY_IDS;
      }

      return cachedParsedIds;
    } catch {
      return EMPTY_IDS;
    }
  }

  function getServerSnapshot(): string[] {
    return EMPTY_IDS;
  }

  function saveIds(ids: string[]): void {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const unique = Array.from(new Set(ids));
      const serialized = JSON.stringify(unique);
      window.localStorage.setItem(storageKey, serialized);
      cachedRawValue = serialized;
      cachedParsedIds = unique;
      window.dispatchEvent(new Event(changeEventName));
    } catch {
      // Ignore quota or privacy-mode storage write failures gracefully.
    }
  }

  function toggleId(id: string): string[] {
    const current = getSnapshot();
    const exists = current.includes(id);
    const next = exists
      ? current.filter((existing) => existing !== id)
      : [...current, id];
    saveIds(next);
    return next;
  }

  function clear(): void {
    saveIds([]);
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
    saveIds,
    toggleId,
    clear,
    subscribe,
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

export const getFavoriteStyleIdsSnapshot = unicodeFavoritesStore.getSnapshot;
export const getFavoriteStyleIdsServerSnapshot =
  unicodeFavoritesStore.getServerSnapshot;
export const saveFavoriteStyleIds = unicodeFavoritesStore.saveIds;
export const toggleFavoriteStyleId = unicodeFavoritesStore.toggleId;
export const clearFavoriteStyleIds = unicodeFavoritesStore.clear;
